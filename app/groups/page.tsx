import Header from "../header";

const groups = [
  {
    name: "ALGAJAD",
    price: "3x nädalas 75€",
    schedule: [
      "Esmaspäev 15:00-16:30",
      "Kolmapäev 15:00-16:30",
      "Reede 15:00-16:30",
    ],
    coaches: ["Artemi Larionov"]
  },
  {
    name: "EDASIJÕUDNUD ALGAJAD",
    price: "3x nädalas 75€",
    schedule: [
      "Esmaspäev 15:00-16:30",
      "Kolmapäev 15:00-16:30",
      "Reede 15:00-16:30",
    ],
    coaches: ["Valentyn Kopylov"]
  },
  {
    name: "EDASIJÕUDNUD",
    price: "3x nädalas 75€",
    schedule: [
      "Esmaspäev 16:30-18:00",
      "Kolmapäev 16:30-18:00",
      "Reede 16:30-18:00",
    ],
    coaches: ["Artemi Larionov"]
  },
  {
    name: "SEMI-PRO",
    price: "85€ kuus (5x nädalas)",
    schedule: [
      "Esmaspäev 16:30-18:00",
      "Teisipäev 16:30-18:00",
      "Kolmapäev 16:30-18:00",
      "Neljapäev 16:30-18:00",
      "Reede 16:30-18:00",
    ],
    coaches: ["Valentyn Kopylov"]
  },
  {
    name: "ELITE ATHLETES",
    price: "100€ kuus (5x nädalas)",
    schedule: [
      "Esmaspäev 18:00-20:00",
      "Teisipäev 19:00-20:30 (Sõjakooli 3)",
      "Kolmapäev 18:00-20:00",
      "Neljapäev 18:30-20:00 (Sõjakooli 3)",
      "Reede 18:00-20:00",
    ],
    coaches: ["Vladimir Stepanjan"]
  },
  {
    name: "ELITE ATHLETES 2",
    price: "100€ kuus (5x nädalas)",
    schedule: [
      "Esmaspäev 18:00-20:00",
      "Teisipäev 19:00-20:30 (Sõjakooli 3)",
      "Kolmapäev 18:00-20:00",
      "Reede 18:00-20:00",
      "Laupäev 11:00-13:00",
    ],
    coaches: ["Julia Õismaa"]
  },
  {
    name: "MINI-JUDO",
    price: "1x nädalas 45€, 2x nädalas 65€",
    schedule: ["Teisipäev 17:00-18:00", "Neljapäev 17:00-18:00"],
    coaches: ["Artemi Larionov"]
  },
  {
    name: "MINI JUDO (4-5 aastased)",
    price: "1x nädalas 45€, 2x nädalas 65€",
    schedule: ["Teisipäev 18:00-19:00", "Neljapäev 18:00-19:00"],
    coaches: ["Julia Õismaa"]
  },
  {
    name: "MINI-JUDO (5-6 aastased)",
    price: "1x nädalas 45€, 2x nädalas 65€",
    schedule: ["Teisipäev 18:00-19:00", "Neljapäev 18:00-19:00"],
    coaches: ["Artemi Larionov"]
  },
  {
    name: "MUINASJUTU LASTEAED",
    price: "1x nädalas 35€, 2x nädalas 50€",
    schedule: [
      "Esmaspäev 15:45-16:45",
      "Kolmapäev 15:50-16:50",
    ],
    coaches: [
      "Darja Mihhailova"
    ]
  },
  {
    name: "PIRITA KOSE LASTEAED",
    price: "1x nädalas 35€, 2x nädalas 50€",
    schedule: [
      "Kolmapäev 16:15-17:15",
      "Neljapäev 15:50-16:50"
    ],
    coaches: [
      "Julia Õismaa",
      "Eduard Avetjan"
    ]
  },
  {
    name: "TÄISKASVANUD ALGAJAD",
    price: "1x nädalas 40€, 2x nädalas 65€",
    schedule: ["Teisipäev 19:15-20:15", "Neljapäev 19:15-20:15"],
    coaches: ["Artemi Larionov"]
  },
  {
    name: "KOONDIS",
    price: "100€ kuus (5x nädalas)",
    schedule: [
      "Esmaspäev 11:00-13:15",
      "Teisipäev 11:00-13:00",
      "Kolmapäev 11:00-13:15",
      "Neljapäev 11:00-13:00",
      "Reede 11:00-13:00",
    ],
    coaches: ["Vladimir Stepanjan"]
  },
];

export default function GroupsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="scroll-mt-16">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h1 className="mb-8 text-2xl font-bold tracking-tight text-brand">Treeningrühmad</h1>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] table-fixed border-collapse">
                <thead>
                  <tr className="border-y border-brand/20 text-left text-sm font-semibold uppercase tracking-wide text-brand">
                    <th className="w-1/3 py-3 pr-8">Rühm</th>
                    <th className="w-1/3 py-3 pr-8">Treener</th>
                    <th className="w-1/3 py-3 pr-8">Treeningute ajad</th>
                    <th className="w-1/3 py-3">Hind (Kuutasu)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand/20">
                  {groups.map((group) => (
                    <tr key={group.name}>
                      <td className="py-4 pr-8 align-top text-lg font-medium text-zinc-800">
                        {group.name}
                      </td>
                      <td className="py-4 pr-8 align-top text-left text-zinc-600">
                        <ul className="space-y-1">
                          {group.coaches.map((coach: string) => (
                              <li key={coach}>{coach}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 pr-8 align-top text-left text-zinc-600">
                        <ul className="space-y-1">
                          {group.schedule.map((time) => (
                            <li key={time}>{time}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 align-top text-left text-zinc-600">{group.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
