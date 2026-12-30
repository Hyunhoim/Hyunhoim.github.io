# Hyunho Lim · Research Notes

[블로그](https://hyunhoim.github.io) · Astro + MDX + KaTeX

Node.js 24에서 `npm ci` 후 `npm run dev`로 확인합니다.
`npm run build`로 정적 페이지를 만듭니다. main 브랜치에 푸시하면 GitHub Actions가 Pages에 배포합니다.

## 글 작성

src/posts 폴더에 영문 소문자와 하이픈으로 이름을 정한 MDX 파일을 추가합니다. 파일명이 글 주소가 됩니다.

```mdx
---
title: "제목"
date: 2027-01-01
category: Paper Reviews
tags: [Transformer, Attention]
description: "질문이나 요약 한 문장"
---

## 첫 번째 소제목

인라인 수식 $x^2$과 코드 블록을 사용할 수 있습니다.
```

- 카테고리는 Research, Paper Reviews, Fundamentals, Projects, Study Notes 중 하나입니다.
- 태그는 2~5개입니다. 날짜가 같으면 order 숫자가 큰 글을 먼저 보여 줍니다.
- 홈 소개는 src/Hero.astro, About은 src/pages/[...path].astro에서 수정합니다.
- 저장소와 글은 공개됩니다. 비공개 데이터나 초안은 커밋하지 마세요.

개인 공부 기록은 category: Study Notes로 분류합니다. 공개 전 원고는 로컬 drafts/에 작성하세요. 이 폴더는 Git과 빌드에서 제외됩니다. 발행하려면 원고를 src/posts/로 옮긴 뒤 커밋합니다.
