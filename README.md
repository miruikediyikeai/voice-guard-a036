# A036 · Voice Guard

[直接试听](https://miruikediyikeai.github.io/voice-guard-a036/) · [算法与实验](https://github.com/Abyss-sword/Voice-Guard/tree/codex/huawei-ecs-reproduction) · [课程前端](https://github.com/Abyss-sword/algorithm_research_frontend/tree/group_a036_submission)

GitHub Pages 托管课程前端和三组试听样例。实时上传需要华为云实例在线。选择「模仿结果 · p234」，点击「用样例试一试」载入原音和参考句，可分别运行原始 VG、快速谱投影、合成反馈和自适应谱投影。上传自己的声音时留空说话人编号。VCTK 样例的来源、许可和变换见[来源记录](docs/samples/group_a036_voice_guard/sample-provenance.json)。

[五组实验对照](https://github.com/Abyss-sword/Voice-Guard/blob/ae7dd0450ff9f48f6d827abbc16627e2ec2be198/docs/40_VG完整步数对照.md)中，原始 VG 的快速和完整步数配置分别防住 4/46 和 6/46 组。快速谱投影、合成反馈、自适应方案分别防住 30、35、38 组。网页选择「原始 VG」后，关闭快速模式可使用完整步数。

在同级 algorithm_research_frontend 目录运行 npm ci 和 npm run build，然后在本仓库运行 node build.mjs。检查 docs 中的生成文件后推送到 main。Pages 来源为 main 分支的 /docs。
