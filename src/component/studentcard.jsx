import React, { useState } from 'react';

function StudentCard(props) {
const [showHobby, setShowHobby] = useState(false);
return (
<div className="w-80 bg-white shadow-xl rounded-lg p-6 m-4 transition-all hover:shadow-2xl">

<h2 className="text-xl font-bold text-gray-900">{props.name}</h2>

<p className="text-sm text-gray-600">{props.nim}</p>
<div className="border-t border-gray-50 my-3"></div>
<p className="text-gray-700">
<span className="font-semibold">Tgl. Lahir: </span>
{props.dob}
</p>
<button
onClick={() => setShowHobby(!showHobby)}
className="mt-4 px-3 py-1 bg-red-200 text-black
text-sm font-semibold rounded-full hover:bg-blue-200"
>
{showHobby ? 'Sembunyikan Hobi' : 'Tampilkan Hobi'}
</button>
{showHobby && (
<div className="mt-3 p-3 bg-red-200 rounded-lg">
<p className="text-gray-700">
<span className="font-semibold">Hobi: </span>
{props.hobby}
</p>
</div>
)}
</div>
);
}
export default StudentCard;

