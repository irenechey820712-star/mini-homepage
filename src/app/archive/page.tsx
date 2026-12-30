import type { Metadata } from "next";
import {
  aiedapIntro,
  aiedapItems,
  bangladeshTrainingIntro,
  bangladeshTrainingLinks,
  boardPosts,
  classMaterialLinks,
  classMaterialsIntro,
  photos,
  profile,
  profileSections,
  waveLinks,
  type ProfileBlock
} from "@/config/linktree";
import { asset } from "@/lib/asset";
import styles from "./archive.module.css";

/* 전체 자료 목록 페이지입니다. (주소: /archive/)
   탭을 누르지 않아도 모든 자료가 HTML 에 바로 들어 있어서
   국립중앙도서관 OASIS 같은 수집 로봇이 읽을 수 있습니다.
   내용은 linktree.ts 에서 가져오므로 자료를 추가하면 여기에도 자동으로 나옵니다. */
export const metadata: Metadata = {
  title: `전체 자료 목록 | ${profile.title}`,
  description: `${profile.title}에 있는 수업자료, 연수 자료, 게시판, 영상을 한 페이지에 모은 목록입니다.`
};

type Item = { id: string; title: string; summary?: string; href: string; label?: string; date?: string };

/* ?tab= 을 붙이면 진입 화면을 건너뛰고 그 탭이 바로 열립니다. */
const tabHref = (tab: string) => asset(`/?tab=${tab}`);

const materialGroups = [...new Set(classMaterialLinks.map(item => item.group))];
const videos = photos.filter(photo => photo.video);

function BackLink() {
  return (
    <a className={styles.back} href={tabHref("home")}>
      ← 미니홈피로 돌아가기
    </a>
  );
}

function SectionHead({ id, title, tab }: { id: string; title: string; tab: string }) {
  return (
    <div className={styles.head}>
      <h2 id={id}>{title}</h2>
      <a href={tabHref(tab)}>미니홈피에서 보기</a>
    </div>
  );
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className={styles.items}>
      {items.map(item => (
        <li key={item.id}>
          <a href={item.href}>{item.title}</a>
          {item.label || item.date ? (
            <span className={styles.meta}>{[item.label, item.date].filter(Boolean).join(" · ")}</span>
          ) : null}
          {item.summary ? <p>{item.summary}</p> : null}
          <span className={styles.url}>{item.href}</span>
        </li>
      ))}
    </ul>
  );
}

function Block({ block }: { block: ProfileBlock }) {
  if (block.kind === "text") return block.lines.map(line => <p key={line}>{line}</p>);
  if (block.kind === "list") {
    return (
      <>
        <h4>{block.heading}</h4>
        <ul>
          {block.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </>
    );
  }
  if (block.kind === "contact") {
    return block.items.map(item => (
      <p key={item.href}>{item.label}: <a href={item.href}>{item.value}</a></p>
    ));
  }
  return block.href ? <p><a href={block.href}>{block.caption ?? block.alt}</a></p> : null;
}

const toc = [
  ["profile", "프로필"],
  ["materials", "수업자료"],
  ["aiedap", "AIEDAP 심화연수"],
  ["bdtraining", "방글라데시 연수"],
  ["board", profile.boardLabel],
  ["media", "영상"],
  ["links", "이웃 미니홈피"]
];

export default function ArchivePage() {
  return (
    <main className={styles.page}>
      <BackLink />
      <header>
        <h1>전체 자료 목록</h1>
        <p>{profile.title} · {profile.introDescription}</p>
        <p>미니홈피의 탭에 나누어 담은 자료를 한 페이지에 모았습니다.</p>
      </header>

      <nav className={styles.toc} aria-label="목차">
        {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <section aria-labelledby="profile">
        <SectionHead id="profile" title="프로필" tab="profile" />
        {profileSections.map(section => (
          <div key={section.id}>
            <h3>{section.title}</h3>
            {section.blocks.map((block, index) => <Block key={index} block={block} />)}
          </div>
        ))}
      </section>

      <section aria-labelledby="materials">
        <SectionHead id="materials" title="수업자료" tab="materials" />
        <p>{classMaterialsIntro}</p>
        {materialGroups.map(group => (
          <div key={group}>
            <h3>{group}</h3>
            <ItemList
              items={classMaterialLinks
                .filter(item => item.group === group)
                .map(item => ({ ...item, label: item.category }))}
            />
          </div>
        ))}
      </section>

      <section aria-labelledby="aiedap">
        <SectionHead id="aiedap" title="AIEDAP 심화연수" tab="aiedap" />
        {aiedapIntro.map(intro => <p key={intro.lang}>{intro.text}</p>)}
        <ItemList items={aiedapItems.map(item => ({ ...item, label: item.category }))} />
      </section>

      <section aria-labelledby="bdtraining">
        <SectionHead id="bdtraining" title="방글라데시 연수" tab="bdtraining" />
        {bangladeshTrainingIntro.map(intro => <p key={intro.lang}>{intro.text}</p>)}
        <ItemList items={bangladeshTrainingLinks} />
      </section>

      <section aria-labelledby="board">
        <SectionHead id="board" title={profile.boardLabel} tab="board" />
        <ItemList items={boardPosts.map(item => ({ ...item, label: item.category }))} />
      </section>

      <section aria-labelledby="media">
        <SectionHead id="media" title="영상" tab="photo" />
        <ul className={styles.videos}>
          {videos.map(video => (
            <li key={video.id}>
              <a href={asset(video.video ?? "")}>
                <img src={asset(video.src)} alt="" loading="lazy" />
                <span>{video.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="links">
        <div className={styles.head}><h2 id="links">이웃 미니홈피</h2></div>
        <ul>
          {waveLinks.map(wave => <li key={wave.id}><a href={wave.href}>{wave.label}</a></li>)}
        </ul>
      </section>

      <BackLink />
    </main>
  );
}
