# BERRYTALE #

BerryTale on 2D-seikkailupeli, joka on toteutettu ryhmäprojektina.

## Pelin kuvaus ##

Pelaaja lähtee metsään poimimaan marjoja äidilleen. Tavoitteena on kerätä vähintään **10 litraa marjoja**, jotta äiti voi leipoa perhelle herkullisen marjapiirakan illaksi.

Matkan aikana pelaaja tutkii erilaisia pelitasoja, kerää marjoja ja kohtaa hahmoja, kuten karhun ja ukon.

Joissakin kohtamisissa pelaaja joutuu ratkaisemaan korttipelihaasteita. Korttipelissä pelaajan täytyy arvata, onko satunnainen numero kahden annetun numeron välissä vai niiden ulkopuolella.  

Korttipelin voitto tai häviö vaikuttaa kerättyjen marjojen määrään.

## Pelin tavoite ##

Pelin tavoitteena on kerätä vähintään 10 litraa marjoja.

Pelaajan täytyy selviytyä korttipelihaasteista ja tehdä oikeita valintoja, jotta hän voi kerätä riittävästi marjoja. 

Jos pelaaja häviää korttipelin, hän voi menettää osan keräämistaan marjoista. Korttipelin voittaminen puolestaan voi kasvattaa marjojen määrää.

Pelin lopussa pelaaja näkee lopputuloksensa tulostaulukossa.

## Tiimityöskentely ##

### Tiimin jäsenet ###

- Yuliia
- Nhu
- Topias
- Artem

### Työnjako ###

Ryhmän jäsenet vastaavat pelin eri osa-alueista seuraavasti:
- Yuliia: vastaa pelin kuvituksesta ja Flaskin backend-toiminnallisuudesta.
- Nhu: vastaa aloitus-, tarina-, loppu- ja tulostaulukkonäkymien HTML-, CSS- ja JavaScript-toteutuksesta.
- Topias: vastaa pääpelin HTML-, CSS- ja JavaScript- toteutuksesta.
- Artem: vastaa korttipelin HTML-, CSS- ja JavaScript- toteutuksesta.
Kehitystyön aikana keskustelemme yhdessä ongelmista, etsimme niihin ratkaisuja ja autamme toisiamme tarvittaessa.

## Käytettyt teknologiat ##

1. HTML: pelin sivujen rakenne
2. CSS: ulkoasu, asettelu ja animaatiot
3. JavaScript: pelilogiikka, käyttäjän toiminnot ja näkyminen päivittäminen
4. Pyhton + Flask: palvelinpuolen toiminnallisuus ja API-rajapinnat
5. HTTP ja API-rajapinnat: tiedonsiirto käyttöliittymän ja taustapalvelimen välillä
6. JSON: pelaajien tulosten tallentaminen
7. Git ja GitHub: versionhallinta, ja ryhmän yhteistyö

## Tärkeimmät ominaisuudet ja toiminnallisuus ##

### 1. Pelaajan nimen tallentaminen

Pelaajan pitää syöttää nimensä aloitusnäkymässä. Nimi lähetetään Flask-palvelimelle ja sitä käytetään pelin aikana.

### 2. Tarinanäkymä

Pelaaja tutustuu pelin alkutarinaan ja tavoitteeseen ennen varsinaisen pelin aloittamista.

### 3. Pelitasot ja marjojen kerääminen

Peli sisältää viisi tasoa, joissa pelaaja kerää marjoja metsän eri alueilla, kuten joen rannalla tai ukon mökin luona. Jokaisella aluella pelaaja voi kohdata erilaisia haasteita.

Palaaja saa lähes aina 2 litraa marjoja jokaisesta poimintakerrasta, jos siihen ei ole sisällytetty korttipelihaastetta. Haaste tulee pelaajalle yllätyksenä, valintana tai pakollisena toimintona edetäkseen pelissä.

Jos haaste on sisällytety marjojenpoimintaan, pelaaja joko saa 2 litraa marjoja voittaessaan haasteen tai menettää saman määrän hävitessään. Jos taas haaste tapahtuu jossain muussa kontekstissa, pelaaja menettää hävitessään 2 litraa marjoistaan, mutta voittaessaan saa vain säilyttää omat marjansa.

### 4. Korttipelihaasteet

Pelaaja kohtaa pelin aikana hahmoja, joiden kanssa hän voi joutua pelaamaan korttipeliä.

Korttipelissä näytetään kaksi satunnaista numeroa. Pelaajan tehtävänä on arvata, onko seuraava numero niiden välissä vai ulkopuolella. 

Korttipeli päättyy, kun pelaaja saa kolme voittoa tai kolme häviötä.

### 5. Loppunäkymä

Pelin päätyttyä pelaaja saada ilmoituksen siitä, onnistuiko hän keräämään riittävästi marjoja. 

### 6. Tulostaulukko

Tulostaulukossa näytetään viisi parasta tulosta kerättyjen marjojen määrän perusteella. Pelaaja näkee myös oman tuloksensa ja sijoituksensa. Tulokset tallennetaan JSON-tiedostoon Flaskin avulla.

Jos tulostaulukko avataan suoraan aloitusnäkymästä, pelaajan edellistä henkilökohtaista tulosta ei näytetä. 

### 7. Flaskin ja JavaScriptin välinen tiedonsiirto

Pelin käyttöliittymä on toteutettu HTML:n, CSS:n, JavaScriptin avulla. Flask toimii taustapalvelimena.

JavaScript lähettää ja hakee tietoja Flaskin API-rajapintojen kautta käyttäen fetch()- funktiota. Flask käsittelee pelaajan tietoja ja pelituloksia sekä tallentaa tulokset JSON-tiedostoon.

## Pelin käynnistäminen ##

### Vatimukset ###

- Python 3
- Flask

### Asennus ###

Kloonaa projekti Githubista:

```bash
git clone https://github.com/yunavili/BerryTale.git
cd BerryTale
```

Luo virtuaaliympäristö ja aktivoi se:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Asenna Flask:

```bash
pip install Flask
```

Käynnistä palvelin:

```bash
python app.py
```

Avaa peli selaimessa:

http://127.0.0.1:3000

## Projektin rakenne ##

```text
BerryTale/
├── app.py
├── data/
│   ├── scores.json
├── static/
│   ├── css/
│   │   ├── card-game-styles.css
│   │   ├── endscreen_style.css
│   │   ├── leaderboard_style.css
│   │   ├── start_style.css
│   │   ├── story_style.css
│   │   ├── levelstyles.css
│   │   ├── styles.css
│   ├── html/
│   │   ├── game.html
│   │   ├── endscreen.html
│   │   ├── leaderboard.html
│   │   ├── start.html
│   │   ├── story.html
│   ├── js/
│   │   ├── card-game-script.js
│   │   ├── endscreen.js
│   │   ├── leaderboards
│   │   ├── start.js
│   │   ├── story.js
│   │   ├── levels.js
│   │   ├── game.js
│   ├── image/
├── .gitignore
├── ideas.txt
├── .githooks
├── requirements.txt
├── README.md
```

## Kestävän kehityksen tavoitteet ##

Peli ottaa huomioon YK:n kestävän kehityksen tavoitteet käsittelemällä jokaisenoikeuksia, joka on askel eriarvoisuuden vähentämistä kohti.
