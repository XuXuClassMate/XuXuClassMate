# XuXuClassMate

[English](README.md) · **中文**

[www.xuxuclassmate.com](https://www.xuxuclassmate.com)

Test Development Engineer。笔记本上绿灯、真机上白屏的那种事，我当缺陷报，不当「体验优化」。

这个站点是工作现场：已经交出去的工具、能拉取的测试库、以及我怎么测、怎么拦 AI 胡说。数字是活的，不写在 PPT 上。

## 现场

**产品。** 需求进、评审后的用例出——生成器会给自己的初稿打分，不够就改写再评。达梦、瀚高、人大金仓、TiDB 打成开箱即用的镜像，pull 下来就能测，用完扔掉。Lyra 是能点进去看的 QA 报告门户：真实的 Playwright 报告，加上走完整条业务、覆盖 300 多个接口的 JMeter 压测。Open Stats Gateway 把 Docker Hub、ClawHub、GitHub 的公开统计收成一个 API。Relay 是一个人带一队助手时那套不准「顺手做了」的流程。

**笔记。** 性能要写成验收句：谁、哪台设备、哪种网络、哪个分位。Playwright 红了先分类，不准重跑到绿。权限不看按钮藏没藏，看用别人的 ID 打接口是不是 200。

**工作流。** AI 擅长初稿。覆盖、风险、发不发版，人拍板。生成器给一个根本不存在的路由写预期 200 的时候，评审门槛就是为这个设的。

实时拉取、下载、浏览量走 [open.xuxuclassmate.com](https://open.xuxuclassmate.com)。源码 [InnoNestX](https://github.com/InnoNestX)，镜像 [Docker Hub](https://hub.docker.com/u/xuxuclassmate)，技能 [ClawHub](https://clawhub.ai/xuxuclassmate)。
