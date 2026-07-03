export const STORE_TYPES = [
  "餐饮",
  "美容",
  "零售",
  "休闲娱乐",
  "丽人",
  "生活服务",
  "教育培训",
] as const;

export type StoreType = (typeof STORE_TYPES)[number];

export interface GenerateRequest {
  storeType: StoreType;
  productName: string;
  price?: string;
  sellingPoints?: string;
}

export interface GeneratedCopy {
  titles: {
    meituan: string;
    dianping: string;
    xiaohongshu: string;
  };
  sellingPoints: string[];
  xiaohongshuCopy: string;
  dianpingCopy: string;
}
