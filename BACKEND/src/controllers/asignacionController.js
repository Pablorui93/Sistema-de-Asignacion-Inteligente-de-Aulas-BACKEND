import Asignacion from '../models/Asignacion.js';
import Aula from '../models/Aula.js';
import Comision from '../models/Comision.js';

export const getAsignaciones = async (req, res) => {
    try {
        const { tipo } = req.query; // Para poder filtrar por 'Oficial' o 'Simulación'

        let filtro = {};
        if (tipo) filtro.tipo = tipo;

        const asignaciones = await Asignacion.find(filtro)
            .populate('aula', 'nombre capacidad tipoEspacio')
            .populate({
                path: 'comision',
                select: 'codigo cantidadEstimadaAlumnos',
                populate: {
                    path: 'materia',
                    select: 'nombre carrera tipoCursada'
                }
            });

        res.status(200).json(asignaciones);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las asignaciones', error: error.message });
    }
};

export const createAsignacionManual = async (req, res) => {
    try {
        const { comision, aula, dia, horaInicio, horaFin, tipo } = req.body;

        // Validación básica: Verificar que no haya otra asignación en esa aula, mismo día y horario que se superponga
        const conflicto = await Asignacion.findOne({
            aula,
            dia,
            estado: 'Activa',
            $or: [
                { horaInicio: { $lt: horaFin, $gte: horaInicio } },
                { horaFin: { $gt: horaInicio, $lte: horaFin } }
            ]
        });

        if (conflicto) {
            return res.status(400).json({ mensaje: 'Conflicto: El aula ya está ocupada en ese horario.' });
        }

        const nuevaAsignacion = await Asignacion.create({
            comision, aula, dia, horaInicio, horaFin, tipo
        });

        res.status(201).json(nuevaAsignacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la asignación', error: error.message });
    }
};

import { sugerirAulasViables } from '../services/asignadorService.js';

// @desc    Sugerir aulas disponibles según capacidad, equipamiento y horario
// @route   POST /api/asignaciones/sugerir
// @access  Public
export const sugerirAulas = async (req, res) => {
    try {
        const { comisionId, dia, horaInicio, horaFin } = req.body;

        if (!comisionId || !dia || !horaInicio || !horaFin) {
            return res.status(400).json({ mensaje: 'Faltan parámetros requeridos para la simulación' });
        }

        const aulasSugeridas = await sugerirAulasViables(comisionId, dia, horaInicio, horaFin);

        res.status(200).json(aulasSugeridas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al calcular sugerencias', error: error.message });
    }
};

import Materia from '../models/Materia.js'; // Asegurate de importar Materia arriba si no estaba
// (Asumo que ya tenías importado Asignacion y Comision en este archivo)

// @desc    Liberar aulas de un cuatrimestre específico (Cierre de ciclo)
// @route   POST /api/asignaciones/liberar-cuatrimestre
export const liberarAulasCuatrimestrales = async (req, res) => {
    try {
        const { cuatrimestre } = req.body;
        // cuatrimestre debe ser "Primer Cuatrimestre" o "Segundo Cuatrimestre"

        if (!cuatrimestre) {
            return res.status(400).json({ mensaje: 'Se debe especificar qué cuatrimestre cerrar.' });
        }

        // 1. Buscar todas las materias que pertenezcan a ese cuatrimestre
        const materias = await Materia.find({ tipoCursada: cuatrimestre });
        const materiasIds = materias.map(m => m._id);

        if (materiasIds.length === 0) {
            return res.status(404).json({ mensaje: `No se encontraron materias para el ${cuatrimestre}.` });
        }

        // 2. Buscar todas las comisiones vinculadas a esas materias
        const comisiones = await Comision.find({ materia: { $in: materiasIds } });
        const comisionesIds = comisiones.map(c => c._id);

        // 3. Eliminar (liberar) las asignaciones del cronograma oficial de esas comisiones
        const resultado = await Asignacion.deleteMany({ comision: { $in: comisionesIds } });

        res.status(200).json({
            mensaje: `Cierre de ${cuatrimestre} completado con éxito.`,
            asignacionesEliminadas: resultado.deletedCount
        });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al ejecutar el cierre de cuatrimestre', error: error.message });
    }
};

// @desc    Eliminar una asignación del cronograma
// @route   DELETE /api/asignaciones/:id
export const deleteAsignacion = async (req, res) => {
    try {
        const asignacionEliminada = await Asignacion.findByIdAndDelete(req.params.id);
        if (!asignacionEliminada) {
            return res.status(404).json({ mensaje: 'Asignación no encontrada' });
        }
        res.status(200).json({ mensaje: 'Asignación cancelada con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cancelar asignación', error: error.message });
    }
};