import React from "react";

const mentors = [
  {name:"Alex Johnson",skill:"Full Stack Dev",rating:"4.9"},
  {name:"Sarah Chen",skill:"Calculus II",rating:"5.0"},
  {name:"Marcus Davis",skill:"UI/UX Design",rating:"4.8"},
  {name:"Emily Zhang",skill:"Data Science",rating:"4.9"},
];

export default function TopMentors(){

  return(

    <section className="py-24">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-12 text-center">
          Top Rated Mentors
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {mentors.map((mentor)=>(
            <div
              key={mentor.name}
              className="bg-zinc-900 p-6 rounded-xl"
            >

              <h3 className="text-xl font-semibold">
                {mentor.name}
              </h3>

              <p className="text-gray-400">
                {mentor.skill}
              </p>

              <p className="text-yellow-400 mt-2">
                ⭐ {mentor.rating}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>

  )

}