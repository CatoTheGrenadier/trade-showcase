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

## 本地数据与文件存放位置

- `storage/data.json`：自动生成的本地数据文件，保存公司配置、产品列表、工厂相册和客户询盘。
- `storage/uploads/`：通过后台上传的所有产品图、工厂图、Logo 和 PDF 规格书。

## 后续迁移至国内/海外云端说明

所有数据读写与文件上传均已抽象至 `src/lib/storage/types.ts`（`IDataStore` 接口），当前默认实现为 `src/lib/storage/local-store.ts`。后续切换至腾讯云 CloudBase、阿里云 OSS + 轻量服务器、PocketBase 或 Supabase 时，只需替换该实现文件即可，前后台页面无需改动。
