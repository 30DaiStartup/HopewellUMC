import { Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Staff | Hopewell UMC",
  description:
    "Meet the dedicated staff of Hopewell United Methodist Church. Find contact information for our pastor, ministry directors, and office team.",
};

// Staff data from old-site-content/staff.md
const staffMembers = [
  {
    name: "Rev. Don Brown",
    title: "Pastor",
    photo: "/staff-photos/don-brown.jpg",
    phone: "(864) 630-0164",
    email: "pastor@humc1799.com",
    department: "Leadership",
  },
  {
    name: "Jessica Collins",
    title: "Administrative Assistant / Bookkeeper",
    photo: "/staff-photos/jessica-collins.jpg",
    phone: "(864) 967-8181",
    email: "office@humc1799.com",
    department: "Administration",
    officeHours: "Monday–Thursday, 9:00 AM–2:00 PM",
  },
  {
    name: "Stacy Black",
    title: "Director of Marketing",
    photo: "/staff-photos/stacy-black.jpg",
    phone: "(561) 213-3426",
    email: "marketing@humc1799.com",
    department: "Administration",
  },
  {
    name: "Sarah Erskine",
    title: "Director of Christian Education",
    photo: "/staff-photos/sarah-erskine.jpg",
    phone: "(651) 357-3668",
    email: "education@humc1799.com",
    department: "Education & Youth",
  },
  {
    name: "Lera Jackson",
    title: "Director of Youth Ministries",
    photo: null, // No photo available
    phone: "(864) 360-4910",
    email: "youth@humc1799.com",
    department: "Education & Youth",
  },
  {
    name: "Tammy Wilcox",
    title: "Learning Center Director",
    photo: "/staff-photos/tammy-wilcox.jpg",
    phone: "(864) 962-3235",
    email: "learningcenter@humc1799.com",
    department: "Education & Youth",
  },
  {
    name: "JoEllen Borton",
    title: "Music Ministries Coordinator / Choir Director",
    photo: "/staff-photos/joellen-borton.jpg",
    phone: "(703) 447-5972",
    email: "music@humc1799.com",
    department: "Music & Worship",
  },
  {
    name: "Beth Lowe",
    title: "Director of Children's Choir, Handbells, Ukuleles",
    photo: "/staff-photos/beth-lowe.jpg",
    phone: "(704) 480-7262",
    email: "childrenschoir@humc1799.com",
    department: "Music & Worship",
  },
  {
    name: "Ann McDonald",
    title: "Pianist",
    photo: "/staff-photos/ann-mcdonald.jpg",
    phone: "(864) 915-3918",
    email: "pianist@humc1799.com",
    department: "Music & Worship",
  },
  {
    name: "Pat McNabb",
    title: "Praise Team Leader",
    photo: "/staff-photos/pat-mcnabb.jpg",
    phone: "(864) 630-2629",
    email: "praiseteam@humc1799.com",
    department: "Music & Worship",
  },
  {
    name: "Brenda Rau",
    title: "Parish Nursing Coordinator",
    photo: "/staff-photos/brenda-rau.jpeg",
    phone: "(336) 416-6181",
    email: "nursing@humc1799.com",
    department: "Care & Nursing",
  },
];

export default function StaffPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#0b5a7f] text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Staff</h1>
            <p className="text-xl md:text-2xl text-white/90">
              Meet the team that serves Hopewell UMC
            </p>
          </div>
        </div>
      </section>

      {/* Staff Directory Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-center text-gray-600 text-lg mb-12 max-w-3xl mx-auto">
              Our dedicated staff is here to serve you and help you grow in
              your faith journey. Don't hesitate to reach out with any
              questions or needs.
            </p>

            {/* Staff Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {staffMembers.map((staff) => (
                <div
                  key={staff.name}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                >
                  {/* Staff Photo */}
                  <div className="relative w-full aspect-square bg-gray-200">
                    {staff.photo ? (
                      <Image
                        src={staff.photo}
                        alt={staff.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#0b5a7f]/10">
                        <div className="w-24 h-24 rounded-full bg-[#0b5a7f]/20 flex items-center justify-center">
                          <span className="text-4xl text-[#0b5a7f] font-bold">
                            {staff.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Staff Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{staff.name}</h3>
                    <p className="text-sm text-[#0b5a7f] font-semibold mb-4">
                      {staff.title}
                    </p>

                    {/* Office Hours (if applicable) */}
                    {staff.officeHours && (
                      <p className="text-sm text-gray-600 mb-4 italic">
                        {staff.officeHours}
                      </p>
                    )}

                    {/* Contact Info */}
                    <div className="space-y-2">
                      {staff.email && (
                        <a
                          href={`mailto:${staff.email}`}
                          className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#0b5a7f] transition-colors"
                        >
                          <Mail className="h-4 w-4 flex-shrink-0" />
                          <span className="truncate">{staff.email}</span>
                        </a>
                      )}
                      {staff.phone && (
                        <a
                          href={`tel:${staff.phone.replace(/[^0-9]/g, "")}`}
                          className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#0b5a7f] transition-colors"
                        >
                          <Phone className="h-4 w-4 flex-shrink-0" />
                          <span>{staff.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
