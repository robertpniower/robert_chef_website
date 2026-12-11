"use client";

import Link from 'next/link';
import React, { useState } from 'react';

export default function SampleMenusSection() {
  const [activeTab, setActiveTab] = useState(0);

  const menus = [
    {
      tabLabel: "Tapas & Sharing",
      title: "Pica-Pica & Author Tapas",
      subtitle: "Elevated Catalan Sharing Experience",
      courses: [
        { title: "Aperitiu", detail: "Pan con Tomate with 100% Ibérico de Bellota Ham & Gildas" },
        { title: "Mariscos", detail: "Wild Mediterranean Sea Gambes de Palamós with Garlic & Chili Oil" },
        { title: "Clássic Català", detail: "Crispy Iberian Croquetes de Jamón with Truffle Aioli" },
        { title: "Delicatessen", detail: "Charred Octopus (Pop a la Galaica) on Creamy Potato Parmentier" },
        { title: "Postre", detail: "Mini Creamy Churros with Single-Origin Dark Chocolate Dip" }
      ],
      priceNote: "Starting from €85 per guest (Natural Catalan wine selection +€35)",
      image: "https://images.unsplash.com/photo-1718912334263-1518476fe9b1?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      tabLabel: "Mar i Muntanya",
      title: "Traditional Sea & Mountain Tasting",
      subtitle: "5-Course Modern Catalan Degustation",
      courses: [
        { title: "Amuse-Bouche", detail: "Escalivada Tartlet with Anchovies from L'Escala & Smoked Oil" },
        { title: "First Course", detail: "Suquet de Peix: Red Mullet, Saffron Bisque & Toasted Almond Picada" },
        { title: "Main Course", detail: "Slow-Cooked Pork Belly & Wild Scallops with Creamy Polenta" },
        { title: "Pre-Dessert", detail: "Aged Manchego D.O. with Quince Paste (Mel i Mató Inspiration)" },
        { title: "Dessert", detail: "Modern Crema Catalana with Caramelized Glass Crust & Orange Blossom" }
      ],
      priceNote: "Starting from €110 per guest (Empordà & Priorat wine pairing +€45)",
      image: "https://images.unsplash.com/photo-1630175860333-5131bda75071?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      tabLabel: "Iberian Feast",
      title: "Gran Fiesta Gastronómica",
      subtitle: "6-Course Deluxe Spanish Celebration",
      courses: [
        { title: "Welcome Drink", detail: "Gran Reserva Cava paired with Cantabrian Sea Anchovies & Olives" },
        { title: "Entrante", detail: "Salmorejo Cordobés with Crispy Jamón & Quail Egg" },
        { title: "Arroz", detail: "Wood-Fired Socarrat Seafood Paella with Wild Red Prawns & Aioli" },
        { title: "Carne", detail: "Charcoal-Grilled Iberian Pork Presa with Roasted Calçot Onions" },
        { title: "Quesos", detail: "Artisanal Spanish Cheese Board with Fig Chutney & Rosemary Nuts" },
        { title: "Postre", detail: "Deconstructed Torrija with Caramelized Brioche & Vanilla Ice Cream" }
      ],
      priceNote: "Starting from €135 per guest (Sommelier Somontano & Rioja pairing included)",
      image: "https://images.unsplash.com/photo-1630175860333-5131bda75071?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
  ];

  return (
    <section id="sample-menus" className="py-20 bg-stone-50 border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">Gastronomic Curations</span>
          <h2 className="font-script text-6xl sm:text-7xl font-normal normal-case tracking-normal text-stone-900 mt-2">Sample menus</h2>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menus.map((menu, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-stone-900 text-stone-50 shadow-sm'
                  : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300/70'
              }`}
            >
              {menu.tabLabel}
            </button>
          ))}
        </div>

        {/* Tab Content Box */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 lg:p-10 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs text-stone-500 uppercase tracking-widest font-semibold">{menus[activeTab].subtitle}</span>
              <h3 className="font-heading text-2xl sm:text-3xl text-stone-900 mt-1">{menus[activeTab].title}</h3>
            </div>

            <div className="space-y-4 pt-2 border-t border-stone-100">
              {menus[activeTab].courses.map((course, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm">
                  <span className="font-medium text-stone-900 min-w-32">{course.title}</span>
                  <span className="text-stone-600 font-light sm:text-right">{course.detail}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-stone-500 italic">{menus[activeTab].priceNote}</span>
              <Link href="/booking" className="px-5 py-2.5 rounded-sm bg-stone-900 text-stone-50 font-heading uppercase tracking-[0.16em] text-xs font-medium hover:bg-stone-800 transition-all text-center">
                Request custom menu
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="aspect-4/3 rounded-xl bg-stone-200 bg-cover bg-center border border-stone-200 shadow-inner transition-all duration-500"
              style={{ backgroundImage: `url('${menus[activeTab].image}')` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
