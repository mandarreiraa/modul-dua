import React from "react";
import StudentCard from "../component/studentcard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function openCalculator() {
    sessionStorage.setItem("allowedToCalculator", "true");
    navigate("/calculator");
  }

  return (
    <div className="min-h-screen bg-red-950 flex flex-col items-center p-8">

      <h1 className="text-4xl font-bold text-white mb-8">
        ✨ Kartu Nama Mahasiswa ✨
      </h1>

      {/* FIX CONTAINER AGAR TIDAK MENUTUP TOMBOL */}
      <div className="bg-red-900 p-6 rounded-lg w-full max-w-5xl 
                      flex flex-wrap justify-center gap-6 shadow-lg relative z-0">

        <StudentCard
          name="Amanda Parreira"
          nim="101012400042"
          dob="1 Agustus 2006"
          hobby="Membaca Buku"
        />

        <StudentCard
          name="Nasya Ines Salsabila"
          nim="101012400238"
          dob="22 Juli 2006"
          hobby="Berenang"
        />

        <StudentCard
          name="Hafizh Perdana"
          nim="101012400205"
          dob="20 Maret 2006"
          hobby="Bermain Futsal"
        />

      </div>

      <button
        onClick={openCalculator}
        className="mt-10 px-6 py-3 bg-white text-black font-bold rounded-lg shadow-md 
                   hover:bg-red-300 relative z-50"
      >
        💋 Buka Kalkulator 💋
      </button>

    </div>
  );
}
