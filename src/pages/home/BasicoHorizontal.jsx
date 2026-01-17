
import { supabase } from "../../supabaseClient";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useEffect, useState } from 'react';

const supabaseUrl = 'https://ctkmstznoyaxsszowzch.supabase.co/storage/v1/object/public/productos/';
const PLACEHOLDER_IMG = 'https://placehold.co/400x300/CCCCCC/333333?text=Sin+Imagen';

const BasicoHorizontal = () => {
     const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    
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
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Personajes</h4>
                <p>{error}</p>
            </div>
        );
    }


    return (
        <div className="container my-5 ">
            <h2 className="mb-4 text-center">Audifonos</h2>

            <div className="swiper-container">
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    navigation={true}
                    pagination={false}
                    loop={true}
                     style={{ height: '500px' }}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },
                        1400: {
                            slidesPerView: 4,
                            spaceBetween: 40,
                        }
                    }}
                    className="mySwiper"
                >
                    {datos.map((producto) => (
                        <SwiperSlide key={producto.id}>
                            <div className="card h-100">
                                <div className="card-header p-0">
                                    <img src={getImageUrl(producto.imagen)} className="img-fluid" alt={producto.nombre} />
                                </div>
                                <div className="card-body text-center">
                                    <h5 className="card-title">{producto.nombre}</h5>
                                    <p className="card-text text-success fw-bold fs-4">
                                        ${producto.precio}
                                    </p>
                                </div>
                                <div className="card-footer text-center">
                                    <button className="btn btn-outline-primary btn-sm">
                                        Ver Producto
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            </div>


    )
}

export default BasicoHorizontal