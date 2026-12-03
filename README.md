# Kotova Työvuorosovellus

## Projektin kuvaus

Kotova Työvuorosovellus on Reactilla toteutettu työvuorojen hallintajärjestelmä. Sovelluksen tarkoituksena on helpottaa työntekijöiden työvuorojen seurantaa ja hallintaa sekä tarjota työntekijöille selkeä näkymä omiin työvuoroihinsa.

Sovelluksessa on kaksi käyttäjäroolia:

- Admin
- Työntekijä

Työntekijä voi tarkastella omia työvuorojaan kuukausikalenterissa ja nähdä tarkemmat tiedot kustakin vuorosta.

Admin voi hallita kaikkia työvuoroja yhdestä näkymästä.

## Ratkaistava ongelma

Työvuorojen hallinta voi muuttua haastavaksi erityisesti silloin, kun työvuoroja on paljon ja muutoksia tapahtuu lyhyellä varoitusajalla.

Erityisen ongelmallisia ovat tilanteet, joissa työntekijä sairastuu tai ei pääse suunniteltuun työvuoroon. Tällöin korvaavan työntekijän löytäminen nopeasti voi olla hankalaa.

Sovellus ratkaisee ongelman tarjoamalla:

- Keskitetyn näkymän kaikkiin työvuoroihin
- Työvuorojen lisäämisen ja poistamisen
- Työntekijän vaihtamisen olemassa olevaan työvuoroon
- Työntekijöiden kuukausittaisten työtuntien näkyvyyden

Näiden ominaisuuksien avulla admin voi tehdä vuorojen uudelleenjärjestelyä nopeasti ja tasapuolisesti.

## Toteutetut ominaisuudet

### Työntekijän näkymä

- Kirjautuminen työntekijätunnuksilla
- Kuukausikalenteri
- Omien työvuorojen tarkastelu
- Työvuoron tarkemmat tiedot modal-ikkunassa

### Admin-näkymä

- Kaikkien työvuorojen tarkastelu kuukausinäkymässä
- Päiväkohtaisten työvuorojen tarkastelu
- Uuden työvuoron lisääminen
- Työvuoron poistaminen
- Työntekijän vaihtaminen työvuoroon
- Työntekijöiden kuukausittaisten työtuntien näyttäminen työntekijävalinnan yhteydessä

## Esimerkkitapaus

Työntekijä Maija Mallikas ilmoittaa sairastuneensa samana aamuna.

Admin avaa kyseisen päivän työvuoron ja valitsee toiminnon **"Vaihda työntekijä"**.

Sovellus näyttää vaihtoehtoiset työntekijät sekä heidän kyseisen kuukauden työmääränsä.

Tämän avulla admin voi valita työntekijän, jolla on vähiten työtunteja tai joka on muuten sopivin korvaaja.

Näin työvuoro saadaan siirrettyä nopeasti ilman erillistä taulukkojen tai viestien läpikäyntiä.

## Käytetyt teknologiat

- React
- JavaScript (ES6)
- CSS3
- JSON-pohjainen tietovarasto
- Vite

## Projektin rakenne

```text
src/
├── assets/
│   └── data.json
├── components/
│   ├── AdminCalendarGrid.jsx
│   ├── CalendarGrid.jsx
│   ├── CalendarHeader.jsx
│   ├── DayDetailsModal.jsx
│   ├── LoginForm.jsx
│   └── ShiftModal.jsx
├── pages/
│   ├── Admin.jsx
│   ├── Calendar.jsx
│   ├── Employee.jsx
│   ├── Main.jsx
├── styles/
│   ├── admin.css
│   ├── employee.css
│   └── main.css
├── Main.jsx
└── App.jsx
```

## Käynnistysohje

### 1. Kloonaa GitHub repo

```text
git clone https://github.com/RamM21/Kotova_Demo.git
```


### 2. Asenna riippuvuudet

```bash
npm install
```

### 3. Käynnistä kehityspalvelin

```bash
npm run dev
```

### 4. Avaa selain

```text
http://localhost:5173
```

## Testikäyttäjät

### Admin

```text
Käyttäjätunnus: admin
Salasana: admin123
```

### Työntekijä

```text
Käyttäjätunnus: employee1
Salasana: test123
```

## Jatkokehitys

Mahdollisia jatkokehitysideoita:

- Tietokantaintegraatio
- Työvuorojen tallennus palvelimelle
- Käyttäjien hallinta adminille
- Ilmoitukset työvuoron muutoksista
- Työvuorojen hyväksyntä ja kuittaus
- Mobiiliystävällinen käyttöliittymä

## Tekijä

Rami Mustonen