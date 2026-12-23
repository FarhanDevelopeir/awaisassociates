import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo credits | Awais Associates",
  robots: { index: false },
};

const by4 = {
  name: "CC BY-SA 4.0",
  url: "https://creativecommons.org/licenses/by-sa/4.0",
};
const by3 = {
  name: "CC BY-SA 3.0",
  url: "https://creativecommons.org/licenses/by-sa/3.0",
};

const credits = [
  {
    subject: "Faisal Mosque and the Margalla Hills",
    file: "ALI MUJTABA WLM2015 FAISAL MOSQUE DSC 1542 m.jpg",
    author: "Ali Mujtaba",
    license: by4,
  },
  {
    subject: "Constitution Avenue",
    file: "Constitution Avenue.jpg",
    author: "Zacharie Grossen",
    license: by4,
  },
  {
    subject: "Faisal Mosque at dusk",
    file: "Faisal Masjid From Damn e koh.jpg",
    author: "Abdul Baqi",
    license: by3,
  },
  {
    subject: "The Centaurus and Faisal Mosque",
    file: "Icons of Islamabad.jpg",
    author: "Ghezwan274",
    license: by4,
  },
  {
    subject: "Bahria Enclave entrance",
    file: "Bahria Enclave Entrance.jpg",
    author: "Drsaeed90",
    license: by4,
  },
  {
    subject: "Bahria Town, Rawalpindi",
    file: "Bahria Town Rawalpindi 3.jpg",
    author: "King Eliot",
    license: by4,
  },
];

export default function CreditsPage() {
  return (
    <div className="wrap section">
      <h1 className="h1">Photo credits</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        These photos come from Wikimedia Commons. They were resized, and are
        cropped or tinted in places on this site.
      </p>
      <ul className="mt-10 max-w-3xl">
        {credits.map((c) => (
          <li key={c.file} className="border-t border-line py-2">
            <a
              href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file.replaceAll(" ", "_"))}`}
              className="inline-block py-2.5 font-semibold underline underline-offset-4"
            >
              {c.subject}
            </a>
            <p className="text-muted">
              {c.author},{" "}
              <a
                href={c.license.url}
                className="inline-block py-2.5 underline underline-offset-4"
              >
                {c.license.name}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
