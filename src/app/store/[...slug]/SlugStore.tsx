
import React from "react"; 
import "../../../styles/Title.css";

interface ProfileProps {
  params: { slug: Array<string> };
}

// const fetchData = async (params: { slug: Array<string> }) => {
//   // Simulando una llamada a una API o alguna operación asíncrona
//   const [category, subcategory] = params.slug || [];
//   const data = await fetch(`https://api.example.com/store/${category}/${subcategory}`);
//   return data.json();
//  }


const SlugStore = async ({ params }: ProfileProps) => {
  // Cuando se usa [...slug] en el nombre de la carpeta, slug sera un array de strings.
  // Ejemplo: /store/electronics/phones => params.slug = ['electronics', 'phones']

  // Para futuras versiones no funcionara acceder directo a params por ende se usara React.use(), entonces el objeto de la url pasara a ser una promesa por eso hay que desempaquetar el objeto params.
  // const { slug } = React.use(params);
  const { slug } = params;

  // const dataToRender = await fetchData(params);
  
  return (
    // <div className="max-w-xs rounded overflow-hidden shadow-lg px-8 py-4">
    <div className="flex flex-row items-center justify-center min-h-screen p-8 pb-20 gap-4  ">

      {/* Se puede aplicar clases CSS en Tailwind creando el componente CSS e importandolo, ahi utilizar sus clases  */}
      {/* Tambien se pueden crear las clases en el archivo css global para poder utilizarlas */}
      {/* <h1 className="title">Slug 1 param: {params.slug[0]}</h1> */}

      <h1 className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-extrabold text-gray-700 mr-2">Slug 1 param: {slug[0]}</h1>
      <h1 className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-extrabold text-gray-700 mr-2">Slug 2 param: {slug[1]}</h1>

      {/* {dataToRender?.map((item: { id: string; name: string; description: string }) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>{item.description}</p>
        </div>
      ))} */}
    </div>
  );
};

export default SlugStore;
 