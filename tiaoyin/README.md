学生用的腹部弹性（跳音）练习页。打开后点播放跟着唱，按住画面可以转动。

这一页只给学生练习，不放老师的笔记。

## 打开

学生用手机直接打开：https://taraharris19850-arch.github.io/tiaoyin/

- 用流量也能打开，不需要连 Wi-Fi。第一次打开要下载约 13 MB。
- 打开过一次以后，页面、模型和声音都会存在手机里，之后没网也能打开。
- 可以“添加到主屏幕”，像 App 一样点开。

## 改内容

- 只改节奏、音高、歌词：改 `tiaoyin.js`。
- 改了任何文件以后，把 `sw.js` 第一行的 `VERSION` 换一个新名字，学生下次联网打开时会自动更新。

## 模型

- `models/ecorche.glb`：肌肉和骨骼。来自 Écorché（https://github.com/Charleeh/ecorche），由 BodyParts3D 和 Z-Anatomy 整理而成，许可为 CC BY-SA 4.0。这里只保留了页面会显示的部分（去掉了牙、头骨和脸里面的肌肉）。
- `models/diaphragm.glb`：膈肌。从 Z-Anatomy 的人体模型中单独取出，许可为 CC BY-SA 4.0。
- `models/skin.glb`：人脸。来自 Z-Anatomy，只保留了脸部的皮肤，许可为 CC BY-SA 4.0。

页面里对模型做了改动（仰头、张嘴、口型动画、剪开盖在腹直肌前面的腱膜、换颜色），改动后的结果同样按 CC BY-SA 4.0 提供。
