import { useState } from "react";
import FilteredPage from "./FilteredPage";
import members from "./TeamInfo.json";
import styles from "./Team.module.css";
import appDevTitle from "../assests/appdev-title.svg";
import twitter from "../assests/icons/twitter.png";
import behance from "../assests/icons/behance.png";
import github from "../assests/icons/github.png";
import insta from "../assests/icons/instagram.png";
import link from "../assests/icons/linkedin.png";
import dribble from "../assests/icons/dribble.svg";

const departments = ["Frontend", "Design", "Backend", "Video", "AppDev"];
const socials = [
  ["TwitterLink", "Twitter", twitter],
  ["GithubLink", "GitHub", github],
  ["DribbleLink", "Dribbble", dribble],
  ["InstagramLink", "Instagram", insta],
  ["BehanceLink", "Behance", behance],
  ["LinkedInLink", "LinkedIn", link],
];

const memberImageModules = import.meta.glob(
  "../assests/members/*/*/*.{jpg,jpeg,png,JPG,JPEG,PNG,webp,WEBP,jfif,JFIF}",
  { eager: true, import: "default" }
);

const PHOTO_MODULE_LOOKUP = (() => {
  const lookup = {};
  Object.entries(memberImageModules).forEach(([path, src]) => {
    const match = path.match(/members\/(\d{4})\/([^/]+)\/([^/.]+)\.[a-zA-Z]+$/);
    if (!match) return;
    const [, year, folder, filename] = match;
    lookup[`${year}/${folder.toLowerCase()}/${filename.toLowerCase()}`] = src;
  });
  return lookup;
})();

function resolvePhoto(photoLink) {
  if (!photoLink) return null;
  const match = photoLink.match(/members\/(\d{4})\/([^/]+)\/([^/.]+)\.[a-zA-Z]+$/);
  if (match) {
    const [, year, folder, filename] = match;
    const key = `${year}/${folder.toLowerCase()}/${filename.toLowerCase()}`;
    if (PHOTO_MODULE_LOOKUP[key]) return PHOTO_MODULE_LOOKUP[key];
  }
  return null;
}

export default function TeamPage() {
  const [active, setActive] = useState(departments[0]);
  const team = members.filter(member => member.team === active)
    .sort((a, b) => a.name.trim().localeCompare(b.name.trim()));
  const batches = [...new Set(team.map(member => member.batch))].sort();

  return (
    <FilteredPage title="WE ARE DVM" categories={departments} active={active} onChange={setActive}>
      <div className={styles.directory}>
        <h2 className={styles.verticalTitle} aria-live="polite">
          {active === "AppDev" ? <img src={appDevTitle} alt={active} /> : active}
        </h2>
        {batches.map(year => (
          <section key={year} className={styles.batch}>
            <h3>{year}</h3>
            <div className={styles.grid}>
              {team.filter(member => member.batch === year).map(member => (
                <MemberCard member={member} key={member.id} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </FilteredPage>
  );
}

function MemberCard({ member }) {
  const photo = resolvePhoto(member.PhotoLink);
  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        {photo ? <img src={photo} alt="" loading="lazy" /> : member.name.charAt(0)}
      </div>
      <h4>{member.name}</h4>
      <p>{member.designation || "Team Member"}</p>
      <div className={styles.links}>
        {socials.map(([field, label, icon]) => member[field] && (
          <a key={field} href={member[field]} target="_blank" rel="noreferrer"
            aria-label={member.name + " on " + label}>
            <img src={icon} alt="" />
          </a>
        ))}
      </div>
    </article>
  );
}
