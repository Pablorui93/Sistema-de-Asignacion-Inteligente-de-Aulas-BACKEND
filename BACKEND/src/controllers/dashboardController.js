import Aula from '../models/Aula.js';
import Materia from '../models/Materia.js';
import Comision from '../models/Comision.js';
import Docente from '../models/Docente.js';
import Asignacion from '../models/Asignacion.js';

// @desc    Obtener métricas generales para el panel de control
// @route   GET /api/dashboard
export const getResumenDashboard = async (req, res) => {
    try {
        const [totalAulas, totalMaterias, totalComisiones, totalDocentes, totalAsignaciones] = await Promise.all([
            Aula.countDocuments(),
            Materia.countDocuments(),
            Comision.countDocuments(),
            Docente.countDocuments(),
            Asignacion.countDocuments({ tipo: 'Oficial' }) // Solo contamos las consolidadas
        ]);

        res.status(200).json({
            aulas: totalAulas,
            materias: totalMaterias,
            comisiones: totalComisiones,
            docentes: totalDocentes,
            asignaciones: totalAsignaciones
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las métricas', error: error.message });
    }
};