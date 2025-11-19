import React from 'react';

const Event = () => {
  const events = [
    {
      id: 1,
      title: "Ganga Aarti at Nand Prayag Ghat",
      text: "Witness the mesmerizing evening Ganga Aarti at the confluence of Alaknanda and Nandakini rivers — a divine sight of devotion and peace.",
      img: "https://www.bing.com/th/id/OIP.Vlr_aHTZdexSTQH8XzQh3QHaFi?w=276&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1",
    },
    {
      id: 2,
      title: "Traditional Folk Dance Festival",
      text: "Local artists showcase Garhwali and Kumaoni folk dances, celebrating the vibrant culture and heritage of Uttarakhand.",
      img: "https://www.bing.com/th/id/OIP.WIrIUjH9NSGU7XcvgxQEYwHaE8?w=289&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&pid=3.1&rm=2&ucfimg=1",
    },
    {
      id: 3,
      title: "Village Fair & Handicraft Exhibition",
      text: "Explore local handicrafts, handlooms, and organic produce at Nand Prayag’s annual fair — a perfect blend of art and tradition.",
      img: "https://tse4.mm.bing.net/th/id/OIP.TpvlcyuZSO7oqXczxSEZgAHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 4,
      title: "Trekking Expedition to Kuari Pass",
      text: "Adventure seekers embark on the scenic Kuari Pass trek from Nand Prayag, enjoying panoramic views of Nanda Devi and Chaukhamba.",
      img: "https://th.bing.com/th/id/OIP.nGsp76pUMPs-HIh5sT126gHaEK?w=299&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
    },
    {
      id: 5,
      title: "Eco Awareness Camp",
      text: "An environmental drive to preserve the pristine Himalayas — locals and visitors unite for tree planting and clean-up initiatives.",
      img: "https://th.bing.com/th/id/OIP.oL9o3f5hvc1MUlqPZ0Fe9QHaEH?w=302&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
    },
    {
      id: 6,
      title: "Yoga Retreat by the River",
      text: "A rejuvenating yoga and meditation camp along the riverbanks, promoting health, mindfulness, and connection with nature.",
      img: "https://th.bing.com/th/id/OIP.VwzIPfZN46CB7i2kINEFFgHaE8?w=274&h=183&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
    },
    {
      id: 7,
      title: "Local Food Festival",
      text: "Taste the authentic flavors of Garhwal — traditional dishes, homemade pickles, and local delicacies made with Himalayan ingredients.",
      img: "https://th.bing.com/th/id/OIP.ozgne1xUboNFVMzbdH6YMAHaFj?w=210&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
    },
    {
      id: 8,
      title: "Cultural Night & Music Concert",
      text: "An open-air concert under the stars featuring regional music and storytelling — celebrating Nand Prayag’s cultural spirit.",
      img: "https://th.bing.com/th/id/OIP.12-cTDpxZLs8zbZgF199WQHaEK?w=260&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1",
    },
  ];

  return (
    <div className="py-10 px-6 mx-auto min-h-screen ">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 uppercase tracking-wide">
          Events in Nand Prayag
        </h1>
        <p className="text-gray-500 mt-2">
          Experience the beauty, culture, and adventure of Nand Prayag District, Chamoli, Uttarakhand.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 place-items-center cursor-pointer">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl w-full max-w-xs"
          >
            <img
              src={event.img}
              alt={event.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4 text-start">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">
                {event.title}
              </h4>
              <p className="text-gray-600 text-sm">{event.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Event;
