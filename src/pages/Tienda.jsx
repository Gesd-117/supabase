import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, useParams } from "react-router-dom";

const supabaseUrl = 'https://ctkmstznoyaxsszowzch.supabase.co/storage/v1/object/public/productos/';
const PLACEHOLDER_IMG = 'https://placehold.co/400x300/CCCCCC/333333?text=Sin+Imagen';


const Tienda = () => {
    const [datos, setDatos] = useState([]);
    const [subcategorias, setSubcategorias] = useState([]); // Renombrado a plural para claridad
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { tipo, id, titulo } = useParams();
    const navigate = useNavigate();

    const getDatos = async () => {
        setLoading(true); // Reiniciar el estado de carga
        setError(null);    // Limpiar errores

        // 1. Determinar el nombre de la columna a filtrar
        // Si tipo es 'marcas', el filtro es por 'idmarca'. Si es cualquier otra cosa (asumimos 'categorias'), es por 'idcategoria'.
        let columnaFiltro = 'idcategoria';
        if (tipo === 'marcas') {
            columnaFiltro = 'idmarca';
        }
         if (tipo === 'subcategorias') {
            columnaFiltro = 'idsubcategoria';
        }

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
            if (id != 0) {
                // Aquí aplicamos el método .eq() a la columna determinada dinámicamente
                query = query.eq(columnaFiltro, id);
            }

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

    const getSubcategorias = async () => {
        // Solo tiene sentido cargar subcategorías si estamos en el filtro de 'categorias'
        if (tipo !== 'categorias' || !id || id === '0') {
            setSubcategorias([]);
            return;
        }

        try {
            let query = supabase
                .from('subcategorias')
                .select('id, nombre');

            // Filtra solo las subcategorías que pertenecen a la categoría principal
            query = query.eq('idcategoria', id);

            const { data, error } = await query;

            if (error) {
                throw new Error(error.message || 'Error al obtener subcategorías.');
            }

            setSubcategorias(data);
        } catch (err) {
            console.error('Error al obtener subcategorías:', err);
            // No establecemos error global, solo para el componente
        }
    };

useEffect(() => {
        // Ejecuta ambas consultas.
        // Usamos una función anónima async para manejar el estado de carga total.
        const fetchData = async () => {
            await Promise.all([getDatos(), getSubcategorias()]);
            setLoading(false);
        };
        fetchData();
    }, [id, tipo]);

    //un  Función para manejar la URL de la imagen y proporcionar fallback
    const getImageUrl = (path) => {
        // 1. Si ya es una URL completa (http/https), úsala tal cual
        if (path && path.startsWith('http')) {
            return path;
        }

        // 2. Si hay un nombre/ruta de archivo, concatenar con la URL base del bucket
        if (path) {
            return `${supabaseUrl}${path}`;
        }

        // 3. Fallback si no hay imagen en la BD
        return PLACEHOLDER_IMG;
    };

    if (loading) {
        return (
            <div className="text-center p-3">
                <p>Cargando categorías...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="p-3 text-danger">
                <p>Error: {error}</p>
            </div>
        );
    }

    return (
        <div>
            <div className='text-center py-4'>Tienda ({datos.length})</div>
            <div className="container d-flex align-items-stretch">
                <div className='row'>{datos.map((item) => (
                    <div key={item.id} className="col-md-3">
                        <div className="card">
                            <div className="card-header p-0">
                                <img
                                
                                    src={getImageUrl(item.imagen)}
                                    alt={item.nombre}
                                    className="img-fluid"
                                    onError={(e) => {
                                        // Evitar loop si también falla el placeholder
                                        if (e.target.src !== PLACEHOLDER_IMG) {
                                            e.target.onerror = null;
                                            e.target.src = PLACEHOLDER_IMG;
                                        }
                                    }}
                                />
                            </div>
                            <div className="card-body text-center">
                                <p className="fs-2 fw-bold">{item.nombre}</p>
                                <p>Categorias: {item.idcategoria?.nombre}</p>
                                <p>Subcategorias: {item.idsubcategoria?.nombre}</p>
                                <p>Marca: {item.idmarca?.nombre}</p>
                                <p className="fs-2 text-success">${item.preciofull}</p>
                            </div>
                            <div className="card-footer fs-1 text-center"><button className="btn btn-primary btn-lg">DETALLE</button> </div>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
    )
}

export default Tienda