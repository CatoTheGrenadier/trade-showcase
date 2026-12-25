# 外贸展示站 + 中文管理后台（本地原型）

面向外贸工厂/企业的“线上产品册 + 电子名片”展示站，配套零服务器依赖的全中文管理后台。

## 快速启动

```bash
npm install
npm run dev
```

启动后访问（前后台均支持 **中文 / English** 一键切换，默认中文）：
- **前台展示站**：`http://localhost:3000`
- **管理后台**：`http://localhost:3000/admin`
- **默认管理员密码**：`admin123`（可在 `.env.local` 中修改 `ADMIN_PASSWORD`）

## 数据持久化存储（自动切换）

- **部署在 Netlify 时**：自动使用 **Netlify Blobs**（强一致性 `strong` 模式，无需额外数据库或第三方账号），后台上传的图片/PDF、新增修改的产品、公司设置和买家询盘都会永久保存在云端。
- **本机开发时**：自动使用本地 `storage/data.json` 与 `storage/uploads/`，支持完全离线调试。
- 所有存储逻辑均抽象于 `src/lib/storage/types.ts`（`IDataStore` 接口）。
