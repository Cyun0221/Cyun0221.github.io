import type { GalleryConfig } from "@/types/galleryConfig";

// 相册配置
export const galleryConfig: GalleryConfig = {
	// 相册列表
	albums: [
		// 添加相册的方法：
		// 1. 在 public/gallery/<相册id>/ 目录下放入图片（支持 jpg/png/webp/avif/gif）
		// 2. 在下面的数组中增加一项，例如：
		// {
		// 	id: "my-trip",           // 对应 public/gallery/my-trip/ 目录
		// 	name: "我的旅行",
		// 	description: "一些随手拍的照片",
		// 	location: "苏州",
		// 	date: "2026-12-18",      // 格式为 YYYY-MM-DD
		// 	tags: ["旅行", "日常"],
		// 	// cover: "/gallery/my-trip/cover.jpg",
		// 	// password: "1234",      // 可选：加密相册
		// 	// passwordHint: "生日",  // 可选：密码提示
		// },
	],

	// 瀑布流最小列宽(px)，浏览器根据容器宽度自动计算列数，默认 240
	// 值越小列数越多，值越大列数越少
	columnWidth: 240,
};
