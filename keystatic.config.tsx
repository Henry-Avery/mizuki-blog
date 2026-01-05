import { config, collection, fields } from "@keystatic/core";

export default config({
	storage: {
		kind: "github",
		repo: {
			owner: import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER || "YOUR_GITHUB_USERNAME",
			name: import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO_NAME || "YOUR_REPO_NAME",
		},
	},

	ui: {
		brand: {
			name: "Mizuki Blog",
		},
		navigation: {
			Posts: ["posts"],
		},
	},

	collections: {
		posts: collection({
			label: "博客文章",
			slugField: "title",
			path: "src/content/posts/*",
			format: { contentField: "content" },

			schema: {
				title: fields.slug({
					name: {
						label: "标题",
						validation: { isRequired: true },
					},
				}),

				published: fields.date({
					label: "发布日期",
					validation: { isRequired: true },
					defaultValue: { kind: "today" },
				}),

				updated: fields.date({
					label: "更新日期",
					description: "可选：文章最后更新时间",
				}),

				description: fields.text({
					label: "描述",
					validation: { isRequired: true },
					description: "简短描述，显示在文章列表",
				}),

				image: fields.image({
					label: "封面图",
					directory: "src/content/posts",
					publicPath: "./",
					description: "文章封面图片（可选）",
				}),

				tags: fields.array(
					fields.text({ label: "标签" }),
					{
						label: "标签",
						itemLabel: (props) => props.value,
					}
				),

				category: fields.text({
					label: "分类",
					description: "文章所属分类",
				}),

				draft: fields.checkbox({
					label: "草稿",
					description: "勾选后文章不会显示在博客中",
					defaultValue: false,
				}),

				pinned: fields.checkbox({
					label: "置顶",
					description: "在文章列表顶部显示",
					defaultValue: false,
				}),

				priority: fields.number({
					label: "置顶优先级",
					description: "数字越大越靠前（当多个文章都置顶时）",
					validation: { min: 0 },
				}),

				encrypted: fields.checkbox({
					label: "加密保护",
					description: "需要密码才能查看",
					defaultValue: false,
				}),

				password: fields.text({
					label: "访问密码",
					description: "如果启用加密，请设置密码",
				}),

				author: fields.text({
					label: "作者",
					description: "文章作者名称（可选）",
				}),

				sourceLink: fields.url({
					label: "原文链接",
					description: "如果是转载文章，填写原文链接",
				}),

				licenseName: fields.text({
					label: "许可证",
					description: "例如：CC BY-NC-SA 4.0",
				}),

				content: fields.mdx({
					label: "文章内容",
					extension: "md",
					options: {
						image: {
							directory: "src/content/posts",
							publicPath: "./",
						},
					},
				}),
			},
		}),
	},
});
