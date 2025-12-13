# NeuroSlide AI

![image](./images/zh.png)

**NeuroSlide AI** 是一款高端 Web 应用程序，利用 Google 的 Gemini 2.5 Flash Image 模型，将标准的 PDF 文档转换为纯净、可编辑的 PowerPoint 演示文稿。

它能自动从 PDF 中提取幻灯片，利用计算机视觉和生成式 AI 移除文字覆盖层，同时智能重构背景艺术或渐变，最终导出为原生的 `.pptx` 文件。

## ✨ 核心特性

- **PDF 转图片**: 使用 `pdfjs-dist` 实现 PDF页面的高保真渲染。
- **AI 智能去字**: 调用 `gemini-2.5-flash-image` 智能识别并移除文字，完美重构底层背景。
- **自定义提示词 (Prompts)**: 
  - 支持为整批处理配置全局提示词。
  - 支持单页 **"重绘 (Redraw)"** 功能，可对特定图片进行精细化调整（例如：“移除文字，但保留 Logo”）。
- **智能队列系统**: 采用顺序处理机制，有效管理 API 速率限制，确保高质量输出。
- **PowerPoint 导出**: 使用 `pptxgenjs` 生成原生 `.pptx` 文件，将处理后的图片设为全屏背景。
- **现代 UI/UX**:
  - 极简主义设计，支持深色模式 (Dark Mode)，由 Tailwind CSS 驱动。
  - 内置中英双语支持。
  - 响应式布局与实时状态指示。

## 🚀 快速开始

### 前置要求

- **Node.js**: 请确保您的环境中已安装 Node.js。
- **Gemini API Key**: 您需要从 [Google AI Studio](https://aistudio.google.com/) 获取有效的 API 密钥。

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/neuroslide-ai.git
   cd neuroslide-ai
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   在根目录下创建一个 `.env` 文件，并添加您的 Google Gemini API Key：
   ```env
   API_KEY=your_google_api_key_here
   ```
   *注意：本项目在客户端直接使用 `process.env.API_KEY`。在生产环境中构建时，请确保您的 API Key 得到妥善保护或通过代理访问。*

4. **运行应用**
   ```bash
   npm start
   # 或
   npm run dev
   ```

## 🛠 技术栈

- **前端框架**: React 19, TypeScript
- **样式库**: Tailwind CSS
- **AI 集成**: Google GenAI SDK (`@google/genai`)
- **PDF 处理**: PDF.js (`pdfjs-dist`)
- **PPT 生成**: PptxGenJS
- **图标库**: FontAwesome

## 📖 使用指南

1. **上传**: 点击主页上的 PDF 图标，选择您的源文件。
2. **配置**: 默认提示词已设置为移除文字。您可以在输入框中修改它（例如：“移除所有文字，增强色彩饱和度”）。
3. **处理**: 点击右侧的魔法棒按钮开始处理。应用将按顺序处理每一页幻灯片。
4. **预览与微调**: 
   - 并排查看“原图”与“处理后”的幻灯片。
   - 如果某张幻灯片效果不理想，点击该行右侧的 **画笔图标 (Paintbrush)**。
   - 选择源图片（原图或已处理图），输入具体的指令进行重绘。
5. **导出**: 满意后，点击底部的 **导出 PPTX (Download PPTX)** 按钮保存您的演示文稿。

## 📄 许可证

本项目开源并遵循 MIT 许可证。
