import galleryData from "@/data/gallery.json";
import type { GalleryAlbum, GalleryConfig } from "@/types/galleryConfig";

// 相册配置
// 相册元信息保存在 src/data/gallery.json 中，可通过站点 /admin/ 页面管理；
// 图片放在 public/gallery/<相册id>/ 目录下（支持 jpg/png/webp/avif/gif）。
export const galleryConfig: GalleryConfig = {
	// 相册列表
	albums: galleryData.albums as GalleryAlbum[],

	// 瀑布流最小列宽(px)，浏览器根据容器宽度自动计算列数，默认 240
	// 值越小列数越多，值越大列数越少
	columnWidth: 240,
};
