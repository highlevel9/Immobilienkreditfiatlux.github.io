const processSteps = [
  {
    number: "1",
    title: "Online-Formular ausfüllen",
    description: "Füllen Sie das Online-Formular aus. Jetzt bewerben"
  },
  {
    number: "2",
    title: "Pflichtfelder ausfüllen",
    description: "Geben Sie die erforderlichen Details ein und klicken Sie auf Senden"
  },
  {
    number: "3",
    title: "Kontakt aufnehmen",
    description: "Unser Vertreter wird sich mit Ihnen in Verbindung setzen"
  }
];

const loanTypes = [
  "Autokredit",
  "Immobilienkredit", 
  "Bildungskredit",
  "Geschäftskredit",
  "Personalkredit"
];

export default function Process() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Einfach & Sicher starten
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Nur 3 Schritte entfernt von Ihrer Finanzlösung
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-white text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-4">
                {step.title}
              </h3>
              <p className="text-blue-100">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">
            Lassen Sie uns Ihrem Unternehmen beim Wachstum helfen!
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {loanTypes.map((type, index) => (
              <span 
                key={index}
                className="bg-white bg-opacity-20 px-4 py-2 rounded-full text-sm"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
