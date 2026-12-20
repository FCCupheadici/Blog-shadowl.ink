---
title: "Pourquoi installer une IA locale en 2026 ?"
date: 2026-12-20
categories: ["ia"]
tags: ["ia-locale", "ollama", "anythingllm", "powershell"]
description: "Mon retour d'expérience : outils testés, choix du modèle, installation et comparaison avec Claude sur un cas concret."
draft: false
---

Au moment où j'écris ces lignes, l'IA générative s'est fait une place plus vite que n'importe quelle autre technologie avant elle. La plupart des gens l'utilisent via des services en ligne comme Claude, Gemini ou ChatGPT, qui tournent dans d'énormes datacenters. Mais on peut aussi faire tourner une IA directement sur son propre PC. C'est ce que j'ai voulu tester.

## Contexte

Au départ, c'était surtout de la curiosité : je voulais voir où en était l'IA locale par rapport aux IA populaires hébergées en ligne.

Et honnêtement, elle a bien progressé entre 2025 et 2026. Un PC de particulier avec une carte graphique récente peut aujourd'hui faire tourner des modèles tout à fait utilisables au quotidien, même s'ils restent encore loin des meilleurs modèles en ligne.

Ce qui rend l'IA locale intéressante, ce n'est donc pas de battre ChatGPT, mais plutôt :

- **la confidentialité** : tes données ne quittent jamais ta machine ;
- **le fonctionnement hors ligne** : pas besoin de connexion internet ;
- **pas d'abonnement** : une fois le matériel acheté, c'est gratuit ;
- **la liberté** : tu choisis ton modèle, tu en changes quand tu veux, et tu peux le brancher à d'autres outils.

## Quelques chiffres
Ollama, l'outil le plus connu pour faire tourner une IA en local, revendique aujourd'hui [8,9 millions de développeurs](https://ollama.com/blog/all-aboard-open-models). Il prend en charge les nouveaux modèles ouverts dès leur sortie.

Malgré cette progression, l'IA locale reste surtout utilisée par les développeurs et les passionnés.

## Ma configuration

- **Carte graphique** : NVIDIA GeForce RTX 5070 (12 Go de mémoire vidéo)
- **Processeur** : AMD Ryzen 7 7800X3D
- **RAM** : 32 Go
- **OS** : Windows

## Les bonnes questions à se poser avant de commencer

Avant de choisir quoi que ce soit, il y a selon moi trois questions à se poser :

1. **Quelles tâches je veux confier à l'IA ?** Discuter, coder, résumer des documents, faire tourner des agents… Et comprendre comment elle s'y prend.
2. **Quel modèle est adapté, et donc quel matériel ?** C'est surtout la mémoire de la carte graphique qui décide de la taille du modèle qu'on peut faire tourner.
3. **Comment gérer le stockage ?** Les modèles pèsent plusieurs gigaoctets chacun, sans compter tout ce que l'IA va produire.

## Les outils testés

Après quelques recherches, j'ai testé deux familles de solutions :

- **AnythingLLM** et **LM Studio**
- **Ollama** et ses modèles

### AnythingLLM / LM Studio

Ces deux logiciels offrent une interface très proche des IA grand public : une liste de conversations et des modèles qu'on sélectionne en un clic.

On peut aussi créer des espaces de travail pour regrouper ses conversations par sujet, déposer des documents et même créer des agents ou des compétences, un peu comme sur Claude.

![Interface d'AnythingLLM](image.png)

### Ollama

Ollama a une interface plus épurée, mais il s'intègre très bien à des outils comme Codex, Claude Code ou OpenClaw.

![Interface d'Ollama](image-1.png)

De mon côté, j'ai surtout utilisé **Ollama** : il est plus simple à prendre en main, et je voulais le combiner avec des agents.

## C'est quoi un agent IA ?

Un chatbot répond à une question, puis s'arrête. Un **agent**, lui, reçoit un objectif et enchaîne les étapes tout seul : il réfléchit, choisit un outil (lire un fichier, lancer une commande, chercher sur le web…), regarde le résultat, puis recommence jusqu'à avoir atteint l'objectif.

Il s'appuie sur un modèle de langage pour raisonner, une mémoire pour garder le contexte, et des outils pour agir. On lui fixe aussi des garde-fous : un nombre maximum d'étapes et des actions interdites.

Je reviendrai plus en détail sur les agents, et notamment sur OpenClaw, dans un article dédié.

## Choisir son modèle

Pour Ollama comme pour AnythingLLM, il faut télécharger un modèle adapté aux capacités de sa machine. Pour m'y retrouver, je me suis appuyé sur [quelleia.com](https://quelleia.com/local/), qui indique quels modèles tiennent sur une carte graphique donnée, avec leur score par tâche.

![Recommandations de quelleia.com pour une RTX 5070](image-3.png)

![Classement des modèles par tâche sur quelleia.com](image-2.png)

J'ai choisi **Qwen3 14B**. Au moment où j'ai fait mes tests, Ministral 3 14B et Qwen3.5-9B, aujourd'hui les mieux notés pour ma carte (captures ci-dessus, prises depuis), n'étaient pas encore sortis ou n'avaient pas encore de note ni de benchmark. Je les testerai dans un prochain article. De plus, Qwen3 14B est un modèle léger niveau stockage car il fait moins de 10go et vue que mon pc avait peu d'espace de stockage disponible il était le candidat idéal.

## Installation

Une fois Ollama installé, il suffit d'une commande dans PowerShell pour télécharger un modèle :

```powershell
ollama pull qwen3:14b
```

Et pour afficher les modèles installés :

```powershell
ollama list
NAME              ID              SIZE      MODIFIED
qwen3:14b         bdbd182df639    9.3 GB    2 months ago
```

Une fois le modèle téléchargé, il apparaît dans l'interface d'Ollama et vous avez un chatbot qui tourne entièrement en local.

## Le test : Qwen3 14B face à Claude

Pour comparer, j'ai envoyé exactement la même demande à Qwen3 14B (via Ollama, sur mon PC) et à Claude Opus 5.5 (en ligne) :

> créer moi une stack docker pour UpSnap

[UpSnap](https://github.com/seriousm4x/UpSnap) est une petite application web qui permet d'allumer ses machines à distance grâce au Wake-on-LAN. Elle tient dans une seule image Docker.

### La réponse de Claude

![Réponse de Claude](image-4.png)

Claude a répondu en une quinzaine de secondes, avec un fichier `docker-compose.yml` court et prêt à l'emploi. Il utilise la vraie image (`seriousm4x/upsnap`), dont il a vérifié la version sur Docker Hub, et il met le conteneur en `network_mode: host`. C'est indispensable : les paquets Wake-on-LAN doivent être diffusés sur le réseau local, ce qu'un réseau Docker classique ne permet pas. Il explique aussi ce qu'il faut adapter avant de lancer la stack.

### La réponse de Qwen3 14B

![Réponse de Qwen3 14B dans Ollama](image-5.png)

Qwen3 a mis environ 50 secondes, dont une dizaine de secondes de réflexion. Sa réponse est beaucoup plus longue et, à première vue, plus complète : un backend Python/Flask, une base PostgreSQL, un cache Redis et un reverse proxy Nginx.

Le problème, c'est qu'**elle ne correspond pas du tout à UpSnap**. Le modèle ne savait visiblement pas ce qu'était cette application, et au lieu de le dire, il a inventé une stack générique avec une image `upsnap/backend:latest` qui n'existe pas. Telle quelle, cette stack ne fonctionnerait pas.

### Ce que j'en retiens

| | Qwen3 14B (local) | Claude Opus 5.5 (en ligne) |
|---|---|---|
| Temps de réponse | ~50 s | ~15 s |
| Recherche web | Non utilisée | Oui |
| Réponse | Longue, mais inventée | Concise et fonctionnelle |

Ce test montre bien la principale limite d'un petit modèle local : il connaît mal les outils de niche, et quand il ne sait pas, il **invente avec beaucoup d'assurance** (on appelle ça une hallucination). Il faut donc lui donner beaucoup plus de contexte, par exemple préciser ce qu'est UpSnap et quelle image utiliser, et toujours vérifier ce qu'il propose.

Pour être honnête, la comparaison n'est pas tout à fait équitable : Claude a pu chercher sur le web, alors que Qwen3 a répondu uniquement avec ce qu'il connaissait. Ollama propose aussi une recherche web (l'icône en forme de globe), je referai le test avec cette option activée.

## Pour qui je le recommande

L'IA locale est intéressante si :

- tu es curieux et tu aimes bidouiller ;
- tu veux garder tes données chez toi, ou travailler hors ligne ;
- tu as une carte graphique récente avec au moins 12 Go de mémoire vidéo ;
- tes besoins sont simples : reformuler, résumer, discuter, du code basique.

En revanche, pour des tâches complexes ou des sujets pointus, une IA en ligne reste bien plus fiable.

## Conclusion

Sur ma configuration, l'IA locale a un temps de réponse honnête, mais il faut lui donner beaucoup plus de contexte qu'à une IA en ligne, et vérifier ses réponses. Elle est parfaite pour des tâches simples et un usage personnel. Pour les tâches qui demandent plus de connaissances ou de raisonnement, les grands modèles récents comme Claude Fable 5.2 ou GPT-6.3 Astra restent nettement au-dessus.

Merci d'avoir lu ! Si vous avez des questions, n'hésitez pas à me contacter sur Discord.

## Sources :

- [Ollama : All aboard open models](https://ollama.com/blog/all-aboard-open-models) (chiffres)
- [Ollama](https://ollama.com/)
- [AnythingLLM](https://anythingllm.com/)
- [Quelle IA ? Modèles locaux par carte graphique](https://quelleia.com/local/)
- [UpSnap sur GitHub](https://github.com/seriousm4x/UpSnap)
- [Claude](https://claude.ai/)