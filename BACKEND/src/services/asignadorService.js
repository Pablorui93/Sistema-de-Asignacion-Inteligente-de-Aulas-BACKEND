import Aula from '../models/Aula.js';
import Asignacion from '../models/Asignacion.js';
import Comision from '../models/Comision.js';

/**
 * Motor de sugerencia de aulas.
 * Filtra por capacidad, equipamiento y disponibilidad horaria.
 */
export const sugerirAulasViables = async (comisionId, dia, horaInicio, horaFin) => {
    try {
        // 1. Obtener datos de la comisión y sus requisitos
        const comision = await Comision.findById(comisionId).populate('materia');
        if (!comision) throw new Error('Comisión no encontrada');

        const alumnos = comision.cantidadEstimadaAlumnos;
        // Combinamos requisitos de la materia y específicos de la comisión
        const requisitosEquipamiento = [
            ...(comision.materia.necesidadesInfraestructura || []),
            ...(comision.requerimientosEspecificos || [])
        ];

        // 2. Buscar aulas base que cumplan los requisitos físicos
        const queryAulas = {
            estadoOperativo: 'Disponible',
            capacidad: { $gte: alumnos } // La capacidad debe ser mayor o igual a los inscriptos
        };

        // Si requiere equipamiento, buscamos que el aula contenga TODOS los elementos requeridos
        if (requisitosEquipamiento.length > 0) {
            queryAulas.equipamiento = { $all: requisitosEquipamiento };
        }

        const aulasFisicamenteViables = await Aula.find(queryAulas).sort({ capacidad: 1 }); // Ordenamos de menor a mayor para optimizar espacio

        // 3. Filtrar las aulas que ya están ocupadas en ese día y franja horaria
        const aulasSugeridas = [];

        for (let aula of aulasFisicamenteViables) {
            const conflicto = await Asignacion.findOne({
                aula: aula._id,
                dia: dia,
                estado: 'Activa',
                $or: [
                    { horaInicio: { $lt: horaFin, $gte: horaInicio } },
                    { horaFin: { $gt: horaInicio, $lte: horaFin } }
                ]
            });

            // Si no hay conflicto en el cronograma, el aula es una candidata ideal
            if (!conflicto) {
                aulasSugeridas.push(aula);
            }
        }

        return aulasSugeridas;
    } catch (error) {
        throw new Error(`Error en el motor de asignación: ${error.message}`);
    }
};