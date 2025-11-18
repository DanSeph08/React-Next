"use client";

import React from "react";

interface ProfileProps {
  params: { slug: string };
}

const Profile = ({ params }: ProfileProps) => {

  // Para futuras versiones no funcionara acceder directo a params por ende se usara React.use(), entonces el objeto de la url pasara a ser una promesa por eso hay que desempaquetar el objeto params.
  // const { profile } = React.use(params);
  const { slug } = params;

  // Se usa params.profile porque al nombre de la carpeta le pusimos [profile], lo que significa que es una variable dinámica en la ruta.
  return (
    <div className="grid 
    grid-rows-[20px_1fr_20px]
    items-center
    justify-items-center
    min-h-screen
    p-8
    pb-20
    gap-16
    sm:p-20
    font-[family-name:var(--font-geist-sans)]
    ">
      <h1 className="text-3xl font-bold">Profile Page: {slug}</h1>
      <p className="text-lg">This is the profile page.</p>
    </div>
  );
}

export default Profile;
