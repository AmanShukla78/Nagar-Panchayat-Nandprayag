import React from "react";
const About = () => {
  const images = [
    {
      link: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/NandprayagConfluence.JPG/250px-NandprayagConfluence.JPG",
      id: 1,
    },
  ];

  const info = {
    title: "NANDAPRAYAG, UTTRAKHAND.",
    description:
      "Nandaprayag is a town and a nagar panchayat in Chamoli district in the Indian state of Uttarakhand. Nandaprayag is one of the Panch Prayag (five confluences) of Alaknanda River and lies at the confluence of the Alaknanda River and Nandakini River.[2] Nandaprayag was once the capital of the Yadu kingdom,and Nandaprayag is located at 30.33°N 79.33°E. It has an average elevation of 1,358 metres (4,455 feet). The 538 km long NH 58, connecting NCR with the holy shrine Badrinath and the Mana pass near Indo-Tibet border, pass through this quaint town. The town is nestled in the mountainous terrain overlooking the confluence or holy Prayag",
    details: [
      "Location - Chamoli district, Uttarakhand",
      "River - Alaknanda",
      "Capacity - 300 MW",
      "Penstock - 4 Nos., 3.0 m dia, each",
      "Project Cost - 2226.56 crores on Feb, 2015 PL",
    
    ],
  };

  return (
    <div className="max-h-screen mx-auto p-8">
      <h1 className="text-center font-bold text-xl md:text-4xl pb-4 text-black pb-6">
        ABOUT US
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-4 md:max-w-full">
            {info.title}
          </h1>
          <p className="mb-6 text-gray-700">{info.description}</p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            {info.details.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
            <a href="https://en.wikipedia.org/wiki/Nandaprayag" target="_blank" className="mt-4">
              <button className="border border-gray-500 rounded-full px-4 py-1  tracking-wide cursor-pointer hover:bg-green-500 ">
                Learn more
              </button>
            </a>
          </ul>
        </div>
        <div className="grid grid-cols-1 gap-4 max-w-4xl">
          {images.map((img) => (
            <img
              key={img.id}
              src={img.link}
              className="rounded-md w-full  object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
