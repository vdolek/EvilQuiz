# ADR-0047: Zranitelnosti a tajemství hlídají funkce GitHubu

- **Stav:** Platí
- **Datum rozhodnutí:** 2026-12-26
- **Oblast:** Bezpečnost a přihlášení
- **Důvod:** odvozený

## Kontext

Repozitář je veřejný a tajné hodnoty do něj nepatří
([ADR-0039](0039-verejny-repozitar-a-licence.md)). Čím se to a zranitelnosti hlídají, zapsáno nebylo.
Proč vlastník zvolil právě funkce GitHubu, zapsáno není.

## Rozhodnutí

- Dependabot upozorňuje na zranitelné závislosti a otevírá pull requesty s opravou.
- GitHub hledá v repozitáři tajemství a push, který nějaké obsahuje, odmítne.
- CodeQL analyzuje všechny jazyky repozitáře, které podporuje. Dnes to jsou JavaScript
  s TypeScriptem a workflow GitHub Actions.
- Zranitelnost jde nahlásit soukromě přes GitHub.
- Všechno se zapíná v nastavení repozitáře. Vlastní workflow na to není.

## Zvažované alternativy

- Jiné nástroje: nikde zapsané nejsou.

## Důsledky

- Pull request s opravou od Dependabota schvaluje a slučuje vlastník jako každý jiný
  ([ADR-0028](0028-zavislosti.md)).
- Když Dependabot opravu připravit neumí, zůstane jen upozornění a závislost se řeší ručně.
- Nastavení není v kódu, takže jeho změnu neukáže historie repozitáře.

## Zdroje

- Nastavení repozitáře na GitHubu
- [.github/dependabot.yml](../../.github/dependabot.yml)
- Rozhodnutí vlastníka z 2026-12-26, mimo repozitář
