type Project = {
    title: string;
    platform: string;
    type: string;
    link: string;
    onHold?: boolean;
};

const projects: Project[] = [
    {
        title: "AnyAlterations",
        platform: "wordpress",
        type: "theme customization",
        link: "https://anyalterations.com/",
    },
    {
        title: "SleepyPants",
        platform: "shopify",
        type: "theme customization",
        link: "https://sleepypants.co.uk/",
    },
    {
        title: "SuperPart",
        platform: "wordpress",
        type: "theme customization",
        link: "https://superpart.vn/",
    },
    {
        title: "Là Nhà Academy",
        platform: "wordpress",
        type: "built from scratch",
        link: "https://lanhaacademy.vn/",
    },
    {
        title: "Lọc Nước Xanh",
        platform: "wordpress",
        type: "built from scratch",
        link: "https://locnuocxanh247.vn/",
    },
    {
        title: "Ẩm thực sinh thái Xuân Hương",
        platform: "wordpress",
        type: "built from scratch",
        link: "https://sinhthaixuanhuong.com.vn/",
    },
    {
        title: "Southern Star",
        platform: "shopify",
        type: "theme customization",
        link: "https://southernstarus.com/",
    },
    {
        title: "B-RISE",
        platform: "wordpress",
        type: "built from scratch",
        link: "https://b-rise.asia/",
        onHold: true,
    },
];

export default projects;
