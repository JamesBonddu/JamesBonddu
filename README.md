<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JamesBonddu/JamesBonddu/main/assets/banner-dark.png">
    <img alt="Du Wenkai — Embodied AI Data Infrastructure" src="https://raw.githubusercontent.com/JamesBonddu/JamesBonddu/main/assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <b>中文</b> · <a href="https://github.com/JamesBonddu/JamesBonddu/blob/main/README.en.md">English</a>
  &nbsp;|&nbsp; <a href="https://jamesbonddu.github.io/JamesBonddu/">交互式双语简历 / Interactive résumé ↗</a>
</p>

<div align="center">

**为机器点燃火种，与人类智慧同行。**<br>
<i>Light a spark in the machine, and walk alongside human intelligence.</i>

<br><br>

**从它的视角学习，陪它一同成长。**<br>
<i>Learn from its point of view. Grow alongside it.</i>

<br><br>

<i>「不是造物者与造物，而是同一世界里初识的朋友。」</i><br>
<i>Not maker and made — but new friends in one shared world.</i>

</div>

---

**杜文凯 · Du Wenkai** — 具身智能数据基础设施 · 资深产品负责人 / 技术架构
`Shenzhen, China` · **面向全球岗位** · 接受跨时区与跨地域的协作与派遣

## 我在做什么

把真实世界的动作，变成可复现、可追溯、可供训练的数据资产。
从采集现场的生产组织，到多模态数据湖、算子编排与版本化供给 —— 负责产品定义、架构取舍与交付闭环。

## 数字

| 9 年+ · 9 YRS+ | 1.5 万小时 · 15K HRS | 2 个平台 · 2 PLATFORMS | 5 条产品线 · 5 PRODUCT LINES |
| :--- | :--- | :--- | :--- |
| 软件开发与数据平台 | 工业具身数据采集保障 | 具身数据侧 0 → 1 主导 | 同一单位并行承担 |

## 体系

**七步闭环 · The embodied multimodal data loop**

`采集 → 清洗 → 预标 / 精标 → 质检 → 版本化数据集 → 训练供给 → 评测回流`

| 平台 | 角色 | 关键能力 |
| :--- | :--- | :--- |
| 天启具身智能数据平台 · Tianqi | 采集与训练之间的数据管线 | 多模态数据湖、DAG 算子编排、数据集版本与血缘、按版本取数、失败样本回流 |
| 具身数据采集运营管理平台 · Collection Ops | 天启的上游供数侧 | 场景 / 技能 → 采集任务 → 终端与人员排班 → 现场质控 → 验收交付；质量门禁、合规脱敏前置 |

两个平台共用元数据与验收口径，避免生产侧与训练侧的语义断裂；版本冻结 + 血缘追溯让评测结果可定位到具体数据批次。

## 履历

- `2025.03 — now` **比亚迪股份有限公司 · BYD Company Limited** · 产品经理 / 研发架构 · 50+ 人团队 · 2 个平台
- `2020.06 — 2024.12` **图灵人工智能研究院（南京） · Turing AI Institute (Nanjing)** · 平台架构与后端 · 5 条产品线
- `2017.03 — 2019.07` **北京安天网络安全技术有限公司 · Beijing Antiy Network Security** · 安全研发

<details>
<summary>代表项目 / Selected work</summary>

- **天启具身智能数据平台**：主导产品定义与研发架构设计，落地多模态具身数据湖底座、具身算子编排、数据集版本与血缘；平台定位收敛为「数据管线 + 数据资产」，完成私有化交付并支撑训练侧按版本取数。
- **具身数据采集运营管理平台**：从 0 到 1 建成具备多工厂排产、产能看板、质量门禁与合规脱敏能力的采集生产管理平台，保障 **1.5 万小时**工业具身智能数据采集与运营交付。
- **算力云平台 / 灵犀工场**：主导 NetBird 跨地域组网、MinIO / JuiceFS 存储选型与上云架构；打通「训练数据接入 → 微调 → 评估 → 推理服务 → 部署」全链路，在 3 家法院完成私有化部署、服务上千名法官。
- **南京高新区高质量发展信息化基础平台**：基于 DataX 二次开发 + DolphinScheduler + Byzer 治理 6 类多源异构数据，系统稳定运行 2 年以上并通过三级等保（MLPS Level 3）。
- **南京市「宁搏疫」疫情防控一体化平台**：打通公安 / 交通 / 卫健数据交换共享，覆盖 3 类部门数据与 19 个功能模块，支撑上万名防疫工作人员。

</details>

## 能力

- **数据平台底座 / Data platform** — `Python` `Go` `Java` `MinIO / JuiceFS` `Redis` `MySQL / PostgreSQL` `MongoDB` `Milvus`
- **编排与治理 / Orchestration** — `DolphinScheduler / Airflow` `DataX` `CDH / Hive / Byzer` `Metadata / Lineage / Versioning`
- **部署与合规 / Delivery** — `Kubernetes / Docker` `On-prem Delivery` `NetBird` `Observability` `MLPS Level 3`
- **具身工具链 / Embodied toolchain** — `ROS 2` `LeRobot / HDF5` `UMI / VR Teleop` `Teleoperation` `Sim2Real`

**领域认知**：遥操作与真机 / 仿真 Demonstration 取舍、Sim2Real Gap、RGB-D 与点云、关节编码器与 IMU、六维力 / 力矩、视触觉，跨模态时间对齐；原子技能标签、自动预标与人工精修双轨、质检分级、数据集版本与血缘、失败样本回流；工业场景合规脱敏与规模化运营交付。

**组织与影响**：3 个平台级产品从 0 到 1 主导架构落地，同一单位并行承担 5 条产品线；带领研发团队完成任务分解、排期、方案 / 代码评审与带教，统筹多工厂场景采集运营交付节奏；受邀在 Zilliz Unstructured Data Meetup 做技术分享。

## 联系

`Mobile` 176 0048 2090 · `Email` <306211150@qq.com> · `WeChat` YC_DWK

面向全球岗位 · 接受跨时区与跨地域的协作与派遣

---

<p align="center"><a href="https://github.com/JamesBonddu/JamesBonddu/blob/main/README.en.md">English version →</a> &nbsp;·&nbsp; <a href="https://jamesbonddu.github.io/JamesBonddu/">Interactive bilingual résumé →</a></p>
<p align="right"><i>Quiet by design.</i></p>
