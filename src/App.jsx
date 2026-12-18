import { useState } from "react";
import "./App.css";
const times = [
  [
    "Morning",
    "7–8 AM",
    "A quiet beginning",
    "Dog walkers, runners and track athletes share the field. Maintenance workers prepare the space for the day.",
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
    "Football and baseball practices, cycling, picnics and family gatherings make the field noticeably louder and busier.",
    "evening.jpg",
  ],
];
const history = [
  [
    "Early History",
    "Before the Parade Ground",
    "Indigenous people used this land long before it became a public park. Pottery, stone tools, piles of shells and human remains were later discovered in the area. These discoveries provide evidence of a much longer history that is not immediately visible to people visiting the Parade Ground today.",
    "indigenous-map.png",
    "J. B. James, map of an Indigenous village site explored in 1889–1890. Source: NYC archaeological investigation, Figure 3.",
  ],
  [
    "1890",
    "A military landscape",
    "In December 1890, the New-York Daily Tribune reported that workers preparing the land for the National Guard's Parade Ground had discovered evidence of earlier Indigenous use. What I found especially interesting was that the construction of the Parade Ground itself led to the discovery of evidence of people who had used this land long before. The name Parade Ground still serves as a reminder of its military past.",
    "",
    "“Old Indian Relics” (1890).",
  ],
  [
    "1911",
    "A place on the map",
    "A map published in the Atlas of the City of New York in 1911 identifies this area as the Parade Grounds. The map also shows Broadway, the park's lake and Van Cortlandt Station. It illustrates how the park was connected to the growing city through roads and transportation. Interestingly, the remains of the railroad can still be seen in certain areas of the park today. Before conducting this research, I had always wondered what these tracks were originally used for.",
    "historic-map.png",
    "G. W. Bromley & Co. (1911), Plate 43, NYPL Digital Collections.",
  ],
  [
    "1935",
    "A public landscape",
    "A photograph taken by the New York City Department of Parks on April 21, 1935, shows litter scattered across the Parade Ground. I was surprised by this photograph because during my own observations, the field was very clean. I also noticed workers maintaining the area. This made me wonder how the maintenance of public spaces, as well as people's attitudes towards them, may have changed over time.",
    "historic-photo.png",
    "NYC Department of Parks (1935), NYC Municipal Archives.",
  ],
  [
    "2026",
    "A shared space",
    "Today, the Parade Ground serves a very different purpose. It is a place for sports, exercise, relaxation and community gatherings. Its transformation over time reflects how the same piece of land can serve completely different purposes depending on the needs of society. However, not all parts of its history are equally visible today.",
    "parade.jpeg",
    "Skyscanner",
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
    [era, setEra] = useState(2),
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
            How has the Parade Ground evolved into a shared public space, and
            why should it be preserved for different generations?
          </p>
          <div className="split">
            <div>
              <p>
                I visit the Parade Ground regularly to walk my dog. Located in
                the northwest Bronx, this open field is surrounded by a walking
                and running path, trees and sports facilities. Broadway runs
                along one side.
              </p>
              <p>
                What looks like an ordinary field is a place where different
                histories, communities and everyday routines come together.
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
              Location map: Northwest Bronx, around Broadway and Van Cortlandt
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
            What stood out to me during my observations was how the
            meaning of the Parade Ground changed throughout the day,
            even though its physical layout remained the same. In the
            morning, it was primarily a place for exercise and personal
            routines, while in the evening, it became a much more social
            space where people gathered with friends and family.
          </p>
          <p>
            The flexibility of the Parade Ground allows people to use
            it in different ways without necessarily interfering with
            one another. Some activities require designated facilities,
            such as tennis courts and sports fields, while others simply
            require an open space. This is one of the reasons why
            preserving the open areas of the park is so important.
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
            caption="An elevated view of the Parade Ground and the surrounding urban landscape. Source: Skyscanner."
          />
        </Section>
        <Section
          id="history"
          num="03 / LOCAL HISTORY"
          title="A place through time."
        >
          <p>
            Before it became the space I know today, the land served very
            different purposes.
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
            Two nearby census tracts have strikingly different age
            distributions. Tract 351 lies directly west of the field, while
            Tract 345 is farther north along Broadway.
          </p>
          <p>
            For this research, I used 2010 and 2020 Census data accessed through Social Explorer. I divided the population into four age groups and compared the two nearby census tracts with the Bronx as a whole in 2020. I also examined how the populations of the two neighborhoods changed over ten years.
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
            One of the most interesting findings was how different these neighboring communities were. In 2020, 40.7% of Tract 351 residents were between 18 and 34, compared to 25.3% in the Bronx as a whole. In contrast, 23.8% of Tract 345 residents were 65 or older.
          </p>
          <p>
            Both tracts experienced an increase in the share of residents aged 65 and older between 2010 and 2020. This raises questions about how public spaces can adapt to changing needs. Accessible walking paths, benches and shaded areas could be just as important as sports facilities and recreational programs.
          </p>
          <p>
            One limitation of this research is that census data tells us who lives near the park, but not who actually visits it. With that being said, these differences highlight the importance of having a public space that can accommodate people of different generations.
          </p>
        </Section>
        <Section
          id="power"
          num="05 / POLICY & POWER"
          title="Who shapes public space?"
        >
          <p className="lead">The way people experience public space is influenced not only by its physical environment, but also by the decisions made about it.</p>
          <div className="split">
            <div>
              <h3>Whose history remains visible?</h3>
              <p>The name Parade Ground still serves as a reminder of its military past. However, very little can be learned about its much older Indigenous history simply by walking through the field.</p>
              <p>This made me think about how the people who controlled and developed the land influenced which parts of its history remain visible today. Historical signs and educational programs could help visitors learn more about the history of the land.</p>
            </div>
            <div>
              <h3>Who keeps it usable?</h3>
              <p>During my observations, I noticed workers maintaining the field. While visitors may not always pay attention to this work, maintenance plays an important role in making the park welcoming and usable.</p>
              <p>Decisions about public funding, maintenance and infrastructure affect people’s experiences. A public space may be open to everyone, but that does not necessarily mean it is equally accessible to everyone.</p>
            </div>
          </div>
          <div className="split">
            <div>
              <h3>Who gets to use the space?</h3>
              <p>The Parade Ground accommodates organized sports and informal recreation. While some visitors need designated sports facilities, others come to walk, relax or spend time with their families.</p>
              <p>Decisions about how much space is dedicated to particular activities influence who benefits from the park. I think it is important to maintain a balance between organized activities and open areas that people can use freely.</p>
            </div>
            <div>
              <h3>Why does public space matter?</h3>
              <p>In a densely populated city like New York, not everyone has access to private outdoor space. Public parks provide opportunities for exercise, relaxation and social interaction without requiring people to spend money.</p>
              <p>My census research also shows why planning for different age groups is important. Even two neighborhoods located close to one another can have very different populations and potentially different recreational needs.</p>
            </div>
          </div>
          <p className="lead">
            Public space is shaped both by institutions and by the everyday
            activities of the people who use it (Low 2014).
          </p>
        </Section>
        <Section
          id="future"
          num="06 / WHAT’S AT STAKE"
          title="A space worth preserving."
        >
          <p className="lead">
            The Parade Ground matters because different generations and
            communities can share the same space without needing to use it in
            the same way.
          </p>
          <p>
            Throughout my research, I was able to see how the Parade Ground has changed not only throughout history, but also throughout a single day. Its meaning is constantly shaped by the people who use it and the decisions made about it.
          </p>
          <p>
            I think future planning should focus on three things: preserving open space for informal recreation, maintaining accessible paths and facilities for people of different ages, and making the history of the land more visible to visitors.
          </p>
          <p>
            Rather than developing the Parade Ground around the needs of one particular group, I believe its flexibility should be preserved. What makes this place valuable is that people can share the same space without necessarily using it in the same way.
          </p>
          <figure className="closing-photo">
          <img
            src="/images/conclusion.jpg"
            alt="People enjoying the Parade Ground"
          />
          <figcaption>
            The Parade Ground. Source: Living New Deal.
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
