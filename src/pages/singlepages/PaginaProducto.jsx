import React, { useEffect, useState } from 'react'
import { supabase } from "../../supabaseClient";
import { useNavigate, useParams } from 'react-router-dom';

const PaginaProducto = () => {

    const [datos, setDatos] = useState([]);
    const [subcategorias, setSubcategorias] = useState([]); // Renombrado a plural para claridad
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { tipo, id, titulo } = useParams();
    const navigate = useNavigate();
    
    const getDatos = async () => {
        setLoading(true); // Reiniciar el estado de carga
        setError(null);    // Limpiar errores

        

        // 2. Construir la consulta de Supabase
        try {
            // Inicializar la consulta base
            let query = supabase
                .from('productos')
                .select(`
                    id, 
                    nombre, 
                    precio, 
                    preciofull, 
                    imagen,
                    idcategoria (nombre),
                    idsubcategoria (nombre),
                    idmarca (nombre)
                `);

            // 3. Aplicar el filtro dinámico si existe un ID
           
                // Aquí aplicamos el método .eq() a la columna determinada dinámicamente
                query = query.eq("idsubcategoria", 2);


            // 4. Ejecutar la consulta
            const { data, error } = await query;


            if (error) {
                throw new Error(error.message || `Error al obtener productos por ${columnaFiltro}.`);
            }

            setDatos(data);
            setLoading(false);
        } catch (err) {
            console.error('Error al obtener productos:', err);
            setError(err.message);
            setLoading(false);
        }
    };


    useEffect(() => {
        getDatos();
    }, []);
    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Personajes...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="container my-4">
            {/* Botón Volver */}
            <div className="d-flex justify-content-end mb-3">
                <button onClick={() => navigate(-1)} className="btn btn-secondary">
                    ← Volver
                </button>
            </div>

            {/* Título */}
            <h4 className="text-center py-3">Detalle del Producto</h4>

            {/* Fila con imagen y detalles */}
            <div className="row g-4">
                <div className="col-md-4">
                    <img src="" alt="" className="img-fluid rounded shadow-sm" />
                </div>
                <div className="col-md-8">
                    <div className="p-4 h-100 shadow-sm">
                        <h5 className="fw-bold">titulo</h5>
                        <p><strong>Precio:</strong> $precio</p>
                        <p><strong>Categoría:</strong> categoria</p>
                        <p><strong>Marca:</strong> marca</p>
                        <p><strong>Stock:</strong> stock unidades</p>
                        <p><strong>Rating:</strong> </p>
                        <p><strong>Descripción:</strong> descripcion</p>
                    </div>
                </div>
            </div>

        </div>
    );
};


export default PaginaProducto