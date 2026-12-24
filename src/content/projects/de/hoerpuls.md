---
title: HörPuls
summary: "Armband, das gehörlosen Menschen Rauchmelder, Türklingel oder Babyweinen per Vibration und Display meldet. Projekt für den Technicus Award 2027, die Erkennung läuft als Prototyp am PC."
stack: ["Python", "YAMNet"]
role: Einzelprojekt an der HTL Mössingerstraße
category: experiments
order: 16
featured: false
---

Ein Rauchmelder piept, es klingelt an der Tür, das Baby schreit im Nebenzimmer. Wer gehörlos oder stark schwerhörig ist, bekommt das oft nicht mit. Die gängigen Hilfsmittel sind Einzelgeräte, etwa eine Blitzlampe für die Klingel oder ein Rauchmelder mit Rüttelkissen. Sie sind teuer, müssen einzeln verkabelt werden und wirken nur in dem Raum, in dem sie hängen.

HörPuls soll das in einem System zusammenfassen: eine kleine Hörstation mit Mikrofon, die Alltagsgeräusche mit KI erkennt, und ein Armband, das auf einem kleinen Display zeigt, was los ist, und je nach Dringlichkeit unterschiedlich stark vibriert. Zum Start sind sechs Geräusche vorgesehen: Rauchmelder, Türklingel, Babyweinen, Telefon, Wecker und der eigene Name. Die Erkennung soll direkt im Gerät laufen, damit keine Aufnahmen die Wohnung verlassen.

Seit Dezember 2026 ist das Projekt für den Technicus Award 2027 angemeldet, den der Absolventenverband der HTL Mössingerstraße vergibt. Am PC läuft ein erster Prototyp in Python. Er hört über das Mikrofon mit, erkennt das genormte Tonmuster von Rauchmeldern und lernt die eigene Türklingel, das Telefon und den Wecker aus einer Aufnahme. Getestet ist er bisher nur in Simulationen über viele Stunden Sprache, Musik und Alltagsgeräusche. Schwierig sind noch Katzen und Gesang, die wie Babyweinen klingen, und Rauchmelder mit einem anderen Tonmuster.

Hardware gibt es noch nicht. Als Nächstes kommen Aufnahmen mit echten Geräten daheim, ab Februar 2027 dann die Hörstation und das Armband. Für die Station baue ich zwei Varianten auf, einen Mikrocontroller und einen Raspberry Pi, und entscheide nach der Messung. Das Material-Budget liegt bei 250 Euro.

Im Juni soll die Jury den Prototyp selbst ausprobieren können: Ein Rauchmelder-Ton wird abgespielt, und das Armband vibriert. Gespräche mit Betroffenen, wenn möglich über einen Gehörlosenverband in Kärnten, sind eingeplant.
