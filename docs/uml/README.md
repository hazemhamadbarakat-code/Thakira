# Thakira design (UML)

Design documentation from the Software Engineering course project (University of Sharjah), produced by the BugBusters team. It describes the full system the team designed. The web app in this repo implements part of it; see [../ARCHITECTURE.md](../ARCHITECTURE.md) for what is built.

## Use case diagram

Five kinds of user: general visitors, community members, museum representatives, heritage authorities and admins.

![Use case diagram](use-case.png)

## Layered architecture

Three layers: presentation (web and mobile GUI, VR, AI chatbot, map explorer), application (users, stories, quizzes and rewards, content, progress) and data (a centralized database for general data, and an on-chain database for verified heritage records and moderation actions).

![Layered architecture](layered-architecture.jpg)

## Class diagram

![Class diagram](class-diagram.jpg)

## Sequence diagrams

**Explore a chapter.** The visitor picks a chapter, the system loads its timeline and media, updates progress, and can start a VR session for that chapter.

![Explore chapter sequence diagram](sequence-explore-chapter.png)

**Quiz and rewards.** Each answer is validated and scored; when the score meets the unlock criteria, the Reward class unlocks and displays a new achievement.

![Quiz and rewards sequence diagram](sequence-quiz-rewards.png)

## State chart diagrams

**Community member.** Users start as guests, become Explorers after signing in, and become Master Storytellers at 70% heritage completion, which unlocks advanced features.

![Community member state chart](state-community-member.png)

**Chapter.** A chapter moves from loading and fetching data to viewing; edits keep it in a Modifying state until it is validated and published.

![Chapter state chart](state-chapter.png)

**Upload story.** A story is created and saved as a draft, validated (content, file type and size), uploaded with retry on failure, then reviewed and published.

![Upload story state chart](state-upload-story.png)

**Quiz.** The states a quiz session moves through, from starting to scoring and unlocking rewards.

![Quiz state chart](state-quiz.png)
