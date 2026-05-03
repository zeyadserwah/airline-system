
const team = [
  {
    name: "Zeyad Mohammed Abdelhamid Ahmed Serwah",
  },
  {
    name: "Yehia Mohamed Saad Zaghloul Abdo",
  },
  {
    name: "Ali Ahmed Mohamed Elsayed Mohamed Elghamry",
  },
  {
    name: "Mohamed Issam Abdou Mahmoud",
  },
]

export default function Credits() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center bg-sky-50 border border-sky-200 rounded-2xl p-6 mb-8 mt-20">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Project Credits</h2>
        <p className="text-slate-500 text-sm">Under the supervision of Dr.Samar Awad</p>
      </div>


      <h3 className="text-slate-600 font-bold text-xs uppercase tracking-widest mb-4">
        Team Members
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {team.map((member, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:border-sky-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-3 mb-1">
              <div>
                <p className="font-bold text-slate-800 text-sm">{member.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}