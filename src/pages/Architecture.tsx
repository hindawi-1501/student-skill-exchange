import React from "react";

export default function Architecture(){

  const tech = [
    {name:"MongoDB",desc:"Flexible NoSQL database for student profiles."},
    {name:"Express",desc:"Handles backend API routes."},
    {name:"React",desc:"Frontend UI library."},
    {name:"Node.js",desc:"Backend runtime environment."}
  ];

  return(

    <section className="py-24 bg-zinc-950">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Built on the MERN Stack
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {tech.map((t)=>(
            <div key={t.name} className="bg-zinc-900 p-6 rounded-lg">

              <h3 className="font-semibold text-lg">
                {t.name}
              </h3>

              <p className="text-gray-400 mt-2">
                {t.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>

  )

}