# A036 · Voice Guard

[直接试听](https://miruikediyikeai.github.io/voice-guard-a036/) · [算法与实验](https://github.com/Abyss-sword/Voice-Guard/tree/codex/huawei-ecs-reproduction) · [课程前端](https://github.com/Abyss-sword/algorithm_research_frontend/tree/group_a036_submission)

GitHub Pages 托管课程前端和三组试听样例。实时上传需要华为云实例在线。选择「本人录音 · p245」，点击「用样例试一试」，可分别运行原始 VG、快速谱投影、合成反馈和自适应谱投影。上传自己的声音时留空说话人编号。VCTK 样例的来源、许可和变换见[来源记录](docs/samples/group_a036_voice_guard/sample-provenance.json)。

更新：在同级 algorithm_research_frontend 目录运行 npm ci 和 npm run build，然后在本仓库运行 node build.mjs。检查 docs 中的生成文件后推送到 main。Pages 来源为 main 分支的 /docs。
