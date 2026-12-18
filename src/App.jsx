import { useState } from "react";
import "./App.css";
const times = [
  [
    "Morning",
    "7–8 AM",
    "A quiet beginning",
    "The field is relatively quiet in the morning, with a few people walking their dogs, running, or practicing on the track. Maintenance workers can also be seen cleaning the area.",
    "morning.jpg",
  ],
  [
    "Noon",
    "11 AM–12 PM",
    "A midday escape",
    "The park becomes a little busier around noon, with more people walking around the field, enjoying the outdoors, and playing tennis.",
    "day.jpg",
  ],
  [
    "Evening",
    "5–6 PM",
    "The field comes alive",
    "In the evening, the field becomes noticeably louder and busier. Some people come to practice football or baseball, while others ride their bikes, have picnics, or spend time with their families.",
    "evening.jpg",
  ],
];
const history = [
  [
    "Early History",
    "Before the Parade Ground",
    "Long before this land became a public park, it was used by Indigenous people. Pottery, stone tools, piles of shells, and human remains were later discovered in the area (\"Old Indian Relics\" 1890). I found this particularly interesting because you wouldn't know much about this part of the park's history just by walking through the Parade Ground today.",
    "indigenous-map.png",
    "J. B. James, map of an Indigenous village site explored in 1889–1890. Source: NYC archaeological investigation, Figure 3.",
  ],
  [
    "1890",
    "A military landscape",
    "In December 1890, the New-York Daily Tribune published an article about the discoveries made by workers preparing the land for the National Guard's Parade Ground (\"Old Indian Relics\" 1890). What I found interesting was that the construction of the Parade Ground itself led to the discovery of evidence of people who had used this land long before. The name Parade Ground is still a reminder of its military past.",
    "",
    "“Old Indian Relics” (1890).",
  ],
  [
    "1911",
    "A place on the map",
    "A map published in the Atlas of the City of New York in 1911 identifies this area as the Parade Grounds. The map also shows Broadway, the park's lake, and Van Cortlandt Station (G. W. Bromley & Co. 1911). What caught my attention was the railroad, as its remains can still be seen in certain areas of the park today. Before this research project, I had always wondered what these tracks were originally used for.",
    "historic-map.png",
    "G. W. Bromley & Co. (1911), Plate 43, NYPL Digital Collections.",
  ],
  [
    "1935",
    "A public landscape",
    "A photograph taken by the New York City Department of Parks on April 21, 1935, shows litter scattered across the Parade Ground (New York City Department of Parks 1935). I was surprised by this photograph because during my own observations, the field was very clean. I also noticed workers maintaining the area. This made me wonder how the maintenance of the park and people's attitudes towards public spaces have changed over time.",
    "historic-photo.png",
    "NYC Department of Parks (1935), NYC Municipal Archives.",
  ],
  [
    "2026",
    "A shared space",
    "Today, people come to the Parade Ground to exercise, play sports, relax, and spend time with friends and family. I find it interesting how the same piece of land has been used for such different purposes throughout history. But most of this history is not something you would notice when visiting the park today.",
    "view1.jpg",
    "Photograph by Anna Muravyeva, 2026.",
  ],
];
const data = {
  2020: [
    [16.9, 18.5, 40.8, 23.8],
    [14.7, 40.7, 33.1, 11.5],
    [23.7, 25.3, 37.8, 13.1],
  ],
  2010: [
    [18.2, 19.8, 42.2, 19.9],
    [12.8, 43.6, 33.8, 9.8],
  ],
};
function Photo({ file, caption }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure>
      {failed ? (
        <div className="placeholder">
          Photograph to be added
          <br />
          <small>{file}</small>
        </div>
      ) : (
        <img
          src={"/images/" + file}
          alt={caption}
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
function Section({ id, num, title, children }) {
  return (
    <section id={id}>
      <div className="eyebrow">{num}</div>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export default function App() {
  const [time, setTime] = useState(0),
    [era, setEra] = useState(0),
    [year, setYear] = useState("2020");
  const t = times[time],
    h = history[era];
  return (
    <>
      <nav>
        <a className="brand" href="#top">
          THE PARADE GROUND
        </a>
        <div>
          {[
            ["place", "Place"],
            ["day", "Daily life"],
            ["history", "History"],
            ["data", "Data"],
            ["power", "Power"],
            ["future", "Future"],
          ].map(([id, label]) => (
            <a key={id} href={"#" + id}>
              {label}
            </a>
          ))}
        </div>
      </nav>
      <header id="top">
        <div className="hero-content">
          <div className="eyebrow">THE BRONX · NEW YORK CITY · URBS 101</div>
          <h1>
            One Space,
            <br />
            Many Stories.
          </h1>
          <p>
            The past, present and future of Van Cortlandt Park’s Parade Ground
          </p>
          <a className="cta" href="#place">
            Explore the story ↓
          </a>
          <small>Anna Muravyeva · Fall 2026</small>
        </div>
      </header>
      <main>
        <Section
          id="place"
          num="01 / THE PLACE"
          title="More than just a field."
        >
          <p className="lead">
            How has the Parade Ground changed over time, and why is it important to preserve this space for future generations?
          </p>
          <div className="split">
            <div>
              <p>
                I chose the Parade Ground as my site because it is a place I visit regularly to walk my dog. Located in the northwest Bronx, the Parade Ground is a large open grassy field surrounded by trees, a walking and running path, and sports facilities. Broadway runs along one side of the field (Van Cortlandt Park Alliance 2023).
              </p>
              <p>
                Before taking this course, I had never really thought about the history of this place or the role it plays in the lives of the people who visit it. Throughout this semester, I was able to learn more about a place that has been part of my everyday life for years.
              </p>
              <Photo
                file="view2.jpg"
                caption="Photograph by Anna Muravyeva, 2026."
              />
            </div>
            <Photo
              file="mapground.jpg"
              caption="Map of the Parade Ground and its recreational facilities. Source: Van Cortlandt Park Alliance, 2023."
            />
          </div>
          <figure>
            <iframe
              title="Location map of Van Cortlandt Park Parade Ground"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-73.902%2C40.884%2C-73.883%2C40.902&layer=mapnik"
              loading="lazy"
            />
            <figcaption>
              Location map: northwest Bronx, around Broadway and Van Cortlandt
              Park. © OpenStreetMap contributors.{" "}
              <a
                href="https://www.openstreetmap.org/search?query=Van%20Cortlandt%20Park%20Parade%20Ground"
                target="_blank"
                rel="noreferrer"
              >
                Open map
              </a>
              .
            </figcaption>
          </figure>
        </Section>
        <Section
          id="day"
          num="02 / FIELD OBSERVATIONS"
          title="One field, three moments."
        >
          <p>
            What stood out to me during my observations was how the meaning
             of the Parade Ground changed throughout the day, even though physically 
             nothing changed. In the morning, it was primarily a place where people 
             came to exercise, walk their dogs, and just enjoy some fresh air. 
             In the evening, however, it became a much more social space where 
             people gathered with friends and family.
          </p>
          <p>
            What I like about the Parade Ground is its flexibility. People can use the same space 
            in different ways without getting in each other's way. Some activities 
            require designated areas, such as tennis courts and sports fields, while 
            others simply require an open space. This is one of the reasons why preserving 
            the open areas of the park is so important.
          </p>
          <div className="tabs">
            {times.map((x, i) => (
              <button
                key={x[0]}
                className={time === i ? "active" : ""}
                onClick={() => setTime(i)}
              >
                {x[0]}
              </button>
            ))}
          </div>
          <div className="split">
            <Photo
              key={t[4]}
              file={t[4]}
              caption={
                "Photograph by Anna Muravyeva."
              }
            />
            <div className="panel">
              <div className="eyebrow">{t[1]}</div>
              <h3>{t[2]}</h3>
              <p>{t[3]}</p>
              <small>Source: My field notes, Fall 2026.</small>
            </div>
          </div>
          <Photo
            file="parade.jpeg"
            caption="A view of the Parade Ground and the surrounding neighborhood. Source: Skyscanner."
          />
        </Section>
        <Section
          id="history"
          num="03 / LOCAL HISTORY"
          title="A place through time."
        >
          <p>
            One of the things I was most interested in learning about was the history of the Parade Ground. I had been visiting this place without knowing much about its past or even why it was called the Parade Ground.
          </p>
          <div className="tabs timeline">
            {history.map((x, i) => (
              <button
                key={x[0]}
                className={era === i ? "active" : ""}
                onClick={() => setEra(i)}
              >
                {x[0]}
              </button>
            ))}
          </div>
          <div className="split">
            <div className="panel">
              <div className="eyebrow">{h[0]}</div>
              <h3>{h[1]}</h3>
              <p>{h[2]}</p>
              <small>{h[4]}</small>
            </div>
            {h[3] ? (
              <Photo key={h[3]} file={h[3]} caption={h[4]} />
            ) : (
              <div className="quote">
                The history of this land began long before its current name.
              </div>
            )}
          </div>
        </Section>
        <Section
          id="data"
          num="04 / CENSUS ANALYSIS"
          title="Different generations, shared space."
        >
          <p>
            During my observations, I noticed that people of many different ages visit the Parade Ground. This made me wonder who actually lives near the park and how the age distribution of these neighborhoods compares to that of the Bronx as a whole.
          </p>
          <p>
            For my census research, I focused on Census Tracts 351 and 345 because both are located near the Parade Ground. Tract 351 is directly west of the field, while Tract 345 is a little farther north along Broadway. I used census data from Social Explorer and divided the population into four age groups. I compared both tracts with the Bronx as a whole in 2020 and also looked at the 2010 Census to see how the populations of these neighborhoods changed over ten years.
          </p>
          <div className="stats">
            <div>
              <strong>30.3</strong>Tract 351 median age
            </div>
            <div>
              <strong>45.5</strong>Tract 345 median age
            </div>
            <div>
              <strong>15.2</strong>Years of difference (2020)
            </div>
          </div>
          <small>Source: U.S. Census Bureau (2020b), via Social Explorer.</small>
          <div className="panel">
            <div className="charthead">
              <h3>Age distribution, {year}</h3>
              <div className="tabs">
                {["2010", "2020"].map((y) => (
                  <button
                    key={y}
                    className={year === y ? "active" : ""}
                    onClick={() => setYear(y)}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
            <div className="legend">
              {data[year].map((_, i) => (
                <span key={i}>
                  <i
                    style={{ background: ["#315b43", "#a3ad78", "#b97c46"][i] }}
                  />
                  {["Tract 345", "Tract 351", "Bronx"][i]}
                </span>
              ))}
            </div>
            {["Under 18", "18–34", "35–64", "65+"].map((g, j) => (
              <div className="group" key={g}>
                <b>{g}</b>
                {data[year].map((a, i) => (
                  <div className="barrow" key={i}>
                    <div className="track">
                      <div
                        style={{
                          width: a[j] * 2 + "%",
                          background: ["#315b43", "#a3ad78", "#b97c46"][i],
                        }}
                      />
                    </div>
                    <span>{a[j].toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            ))}
            <small>
              Share of resident population (%). Source: U.S. Census Bureau
              (2010a, 2020a), via Social Explorer. Bronx comparison available
              for 2020 only.
            </small>
          </div>
          <p>
            One of the most interesting findings was how different the age distributions of these two neighborhoods were despite the fact that they are located right next to each other. In 2020, 40.7% of residents in Tract 351 were between the ages of 18 and 34, compared to 25.3% in the Bronx as a whole. Meanwhile, 23.8% of residents in Tract 345 were 65 or older (U.S. Census Bureau 2020a).
          </p>
          <p>
            Another thing I noticed was that the percentage of residents aged 65 and older increased in both census tracts between 2010 and 2020 (U.S. Census Bureau 2010a, 2020a). I think this is important to consider when making decisions about the park. While some people may come to the Parade Ground to play sports, others may benefit more from accessible walking paths, benches, and shaded areas.
          </p>
          <p>
            The census data tells us who lives near the park, but not necessarily who uses it. Still, I think these findings show why it is so important to have a public space where people of all ages can find something to do.
          </p>
        </Section>
        <Section
          id="power"
          num="05 / POLICY & POWER"
          title="Who shapes public space?"
        >
          <p className="lead">The way people use and experience the Parade Ground depends not only on the space itself, but also on the decisions made about it.</p>
          <div className="split">
            <div>
              <h3>Whose history remains visible?</h3>
              <p>The name Parade Ground is still a reminder of its military past. However, there is very little that visitors can learn about its much older Indigenous history simply by walking through the field.</p>
              <p>This made me think about how the people who had control over the land also played a role in deciding which parts of its history we learn about today. I think adding historical signs and offering educational programs would help visitors learn more about the history of the land.</p>
            </div>
            <div>
              <h3>Who keeps it usable?</h3>
              <p>During my observations, I noticed workers maintaining the field. This is something that people visiting the park may not necessarily pay attention to, but it plays an important role in making the park a pleasant place for all of us.</p>
              <p>Decisions about how money is spent on the park also affect the people who use it. Just because a public space is open to everyone doesn't necessarily mean that it is equally accessible to everyone.</p>
            </div>
          </div>
          <div className="split">
            <div>
              <h3>Who gets to use the space?</h3>
              <p>People come to the Parade Ground for many different reasons. Some come to practice sports, while others simply want to go for a walk, relax, or spend time with their families.</p>
              <p>If more of the field were dedicated to one particular activity, there would be less space available for other activities. This is why I think it is important to maintain a balance between designated sports areas and open spaces that people can use freely.</p>
            </div>
            <div>
              <h3>Why does public space matter?</h3>
              <p>In a city like New York, not everyone has access to a backyard or another private outdoor space. Public parks give people a place where they can exercise, relax, and spend time with others without having to spend money.</p>
              <p>As my census research showed, even two neighborhoods located close to one another can have very different age distributions. I think this is something we should keep in mind when making decisions about public spaces.</p>
            </div>
          </div>
          <p className="lead">
            Public space is shaped both by institutions and by the everyday activities of the people who use it (Low 2014).
          </p>
        </Section>
        <Section
          id="future"
          num="06 / WHAT’S AT STAKE"
          title="A space worth preserving."
        >
          <p className="lead">
            The Parade Ground is important because it gives people of different ages and backgrounds a place where they can spend their free time in different ways.
          </p>
          <p>
            Before this research project, I never really thought about how much history this place holds. Throughout this semester, I was able to learn more about its past, the people living near it, and the different ways in which people use it today.
          </p>
          <p>
            As the park continues to change over time, I think it is important to preserve its open areas and make sure it remains accessible to people of all ages. I would also love to see more signs throughout the park that tell visitors about the history of the land.
          </p>
          <p>
            I hope the Parade Ground remains a place where people can come to play sports, walk their dogs, spend time with their families, or simply enjoy being outside. I think the fact that this space can serve so many different purposes is what makes it worth preserving.
          </p>
          <figure className="closing-photo">
          <img
            src="/images/dog.jpg"
            alt="Yeva resting on the grass at the Parade Ground"
          />
          <figcaption>
            My dog Yeva at the Parade Ground. Photograph by Anna Muravyeva.
          </figcaption>
        </figure>
        </Section>
        <section id="sources">
          <div className="eyebrow">RESEARCH & CREDITS</div>
          <h2>Sources</h2>
          <p>
            Anna Muravyeva. Field observations (Fall 2026) and photographs.
          </p>
          <p>
            G. W. Bromley & Co. 1911.{" "}
            <a href="https://digitalcollections.nypl.org/items/258ed960-c5fa-012f-ca1c-58d385a7bc34">
              “Plate 43.”
            </a>{" "}
            NYPL Digital Collections.
          </p>
          <p>
            New York City Department of Parks. 1935.{" "}
            <a href="https://nycrecords.access.preservica.com/uncategorized/IO_ef73704d-78a3-41fb-b96c-fc7170eaf26d/">
              Van Cortlandt Park: Littered Lawn, parade ground.
            </a>{" "}
            NYC Municipal Archives.
          </p>
          <p>
            NYC Department of Parks & Recreation. n.d.{" "}
            <a href="https://www.nycgovparks.org/parks/VanCortlandtPark/highlights/12424">
              “Van Cortlandt Park Parade Ground.”
            </a>
          </p>
          <p>
            “Old Indian Relics.” 1890. New-York Daily Tribune, December 14.{" "}
            <a href="https://kingsbridgehistoricalsociety.org/elementor-3170/">
              Kingsbridge Historical Society.
            </a>
          </p>
          <p>
            Low, Setha. 2014. “Spatializing Culture: An Engaged Anthropological
            Approach to Space and Place.” 34–38.
          </p>
          {["2010", "2020"].map((y) => (
            <p key={y}>
              U.S. Census Bureau. {y}a–c.{" "}
              <a
                href={
                  "https://app.socialexplorer.com/data/" +
                  (y === "2010" ? "C2010" : "CDHC2020") +
                  "/metadata?ds=SE&table=T011"
                }
              >
                Age (Short Version)
              </a>
              ;{" "}
              <a
                href={
                  "https://app.socialexplorer.com/data/" +
                  (y === "2010" ? "C2010" : "CDHC2020") +
                  "/metadata?ds=SE&table=T044"
                }
              >
                Median Age by Sex
              </a>
              ;{" "}
              <a
                href={
                  "https://app.socialexplorer.com/data/" +
                  (y === "2010" ? "C2010" : "CDHC2020") +
                  "/metadata?ds=SE&table=T001"
                }
              >
                Total Population
              </a>
              . Social Explorer.
            </p>
          ))}
          <p>
            Van Cortlandt Park Alliance. 2023. Map of the Parade Ground and its recreational facilities.
          </p>
          <p>
            Skyscanner. n.d.{" "}
            <a href="https://www.skyscanner.com/destinations/advice/golf-courses-nyc">
              Golf courses in NYC.
            </a>{" "}
            Photograph of the Parade Ground.
          </p>
          <p>
            Wikipedia. n.d.{" "}
            <a href="https://en.wikipedia.org/wiki/Van_Cortlandt_Park">
              Van Cortlandt Park.
            </a>{" "}
            Background photograph (via Wikimedia Commons).
          </p>
          <p>
            OpenStreetMap contributors.{" "}
            <a href="https://www.openstreetmap.org/copyright">
              Map data and attribution.
            </a>
          </p>
        </section>
      </main>
      <footer>Anna Muravyeva · URBS 101 · Hunter College · Fall 2026</footer>
    </>
  );
}
