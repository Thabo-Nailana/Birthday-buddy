import React, { useState } from "react";
import data from "./data";

const App = () => {
  const [people, setPeople] = useState(data);
  return (
    <main className="min-h-screen bg-linear-to-br from-pink-100 to-purple-200 flex items-center justify-center px-4">
      <section className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        {/*  */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {people.length} birthdays today
        </h2>
        <div className="space-y-4">
          {people.map((person) => {
            const { id, name, age, image } = person;
            return (
              <div className="flex items-center gap-4" key={id}>
                <img
                  className="w-14 h-14 rounded-full object-cover"
                  src={image}
                  alt={name}
                />
                <div>
                  <h3 className="font-semibold">{name}</h3>
                  <p className="text-sm text-gray-500">{age} years old today</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-6">
          {people.length < 1 ? (
            <button
              className="w-full py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition cursor-pointer"
              onClick={() => setPeople(data)}
            >
              reset
            </button>
          ) : (
            <button
              className="w-full py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition cursor-pointer"
              onClick={() => setPeople([])}
            >
              clear all
            </button>
          )}
        </div>
      </section>
    </main>
  );
};

export default App;
