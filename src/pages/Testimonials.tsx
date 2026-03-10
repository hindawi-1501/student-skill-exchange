import React from "react";

export default function Testimonials(){

  const reviews = [
    {
      name:"Jane D",
      text:"SkillSwap helped me learn coding quickly."
    },
    {
      name:"Carlos M",
      text:"Great platform to teach others."
    },
    {
      name:"Sarah Jenkins",
      text:"Found a tutor within minutes."
    }
  ];

  return(

    <section className="py-24">

      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-12">
          Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((r)=>(
            <div key={r.name} className="bg-zinc-900 p-6 rounded-lg">

              <p className="text-gray-300 mb-4">
                "{r.text}"
              </p>

              <span className="text-blue-400">
                {r.name}
              </span>

            </div>
          ))}

        </div>

      </div>

    </section>

  )

}