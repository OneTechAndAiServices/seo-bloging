// // "use client";

// // import React, { useState, useRef } from "react";
// // import {
// //   Row,
// //   Col,
// //   Card,
// //   Button,
// //   Modal,
// //   Form,
// //   Input,
// //   Select,
// //   DatePicker,
// //   Switch,
// //   Upload,
// //   Tag,
// //   Space,
// //   Table,
// //   Popconfirm,
// //   message,
// //   Spin,
// // } from "antd";
// // import { PlusOutlined, UploadOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
// // import dynamic from "next/dynamic";



// // // jodit-react is client-side only; dynamic import ensures no SSR issues
// // const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

// // const { Option } = Select;
// // const { TextArea } = Input;

// // export default function FeaturedBlogs() {
// //   const [form] = Form.useForm();
// //   const editorRef = useRef(null);

// //   // state
// //   const [blogs, setBlogs] = useState([]); // list of featured blogs
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [saving, setSaving] = useState(false); // fullscreen loader
// //   const [imagePreview, setImagePreview] = useState(null);
// //   const [editingKey, setEditingKey] = useState(null); // when editing an item

// //   // open modal for new blog
// //   const openNew = () => {
// //     form.resetFields();
// //     setImagePreview(null);
// //     setEditingKey(null);
// //     setIsModalOpen(true);
// //   };

// //   // open modal for editing existing blog
// //   const openEdit = (record) => {
// //     setEditingKey(record.key);
// //     form.setFieldsValue({
// //       title: record.title,
// //       slug: record.slug,
// //       category: record.category,
// //       excerpt: record.excerpt,
// //       author: record.author,
// //       publishDate: record.publishDate ? moment(record.publishDate) : null,
// //       tags: record.tags || [],
// //       isPublished: record.isPublished,
// //       content: record.content,
// //       featuredImage: record.featuredImage || null,
// //     });
// //     setImagePreview(record.featuredImage || null);
// //     setIsModalOpen(true);
// //   };

// //   // helper - convert file to base64
// //   const getBase64 = (file) =>
// //     new Promise((resolve, reject) => {
// //       const reader = new FileReader();
// //       reader.readAsDataURL(file);
// //       reader.onload = () => resolve(reader.result);
// //       reader.onerror = (error) => reject(error);
// //     });

// //   // Upload props (we override upload — we don't send anywhere)
// //   const uploadProps = {
// //     beforeUpload: async (file) => {
// //       const isImage = file.type.startsWith("image/");
// //       if (!isImage) {
// //         message.error("Only image files are allowed for featured image.");
// //         return Upload.LIST_IGNORE;
// //       }
// //       // convert to base64
// //       const base64 = await getBase64(file);
// //       // set in form
// //       form.setFieldsValue({ featuredImage: base64 });
// //       setImagePreview(base64);
// //       // prevent default upload
// //       return Upload.LIST_IGNORE;
// //     },
// //     showUploadList: false,
// //     accept: "image/*",
// //   };

// //   // on form submit
// //   const onFinish = async (values) => {
// //     try {
// //       setSaving(true);

// //       // capture content from state or form (Jodit is controlled below)
// //       const payload = {
// //         key: editingKey ?? Date.now().toString(),
// //         title: values.title,
// //         slug: values.slug || generateSlug(values.title),
// //         category: values.category || "General",
// //         excerpt: values.excerpt,
// //         author: values.author || "Admin",
// //         publishDate: values.publishDate ? values.publishDate.format("YYYY-MM-DD") : null,
// //         tags: values.tags || [],
// //         featuredImage: values.featuredImage || imagePreview || null,
// //         content: values.content || "", // content from Jodit
// //         isPublished: !!values.isPublished,
// //       };

// //       // simulate network delay
// //       await new Promise((res) => setTimeout(res, 900));

// //       // if editing, replace; else push new
// //       setBlogs((prev) => {
// //         const exists = prev.find((b) => b.key === payload.key);
// //         if (exists) {
// //           return prev.map((b) => (b.key === payload.key ? payload : b));
// //         }
// //         return [payload, ...prev];
// //       });

// //       message.success(editingKey ? "Featured blog updated." : "Featured blog added.");
// //       setIsModalOpen(false);
// //       form.resetFields();
// //       setImagePreview(null);
// //       setEditingKey(null);
// //     } catch (err) {
// //       console.error(err);
// //       message.error("Failed to save. Try again.");
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   // delete handler
// //   const handleDelete = (key) => {
// //     setBlogs((prev) => prev.filter((b) => b.key !== key));
// //     message.success("Featured blog removed.");
// //   };

// //   // helper generate slug
// //   const generateSlug = (title = "") =>
// //     title
// //       .toLowerCase()
// //       .trim()
// //       .replace(/[^a-z0-9\s-]/g, "")
// //       .replace(/\s+/g, "-")
// //       .slice(0, 80);

// //   // table columns
// //   const columns = [
// //     {
// //       title: "Preview",
// //       dataIndex: "featuredImage",
// //       width: 110,
// //       render: (img) =>
// //         img ? (
// //           <div style={{ width: 90, height: 60, overflow: "hidden", borderRadius: 6 }}>
// //             <img src={img} alt="featured" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
// //           </div>
// //         ) : (
// //           <div style={{ width: 90, height: 60, borderRadius: 6, background: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af" }}>
// //             No image
// //           </div>
// //         ),
// //     },
// //     {
// //       title: "Title",
// //       dataIndex: "title",
// //       render: (t) => <b>{t}</b>,
// //       ellipsis: true,
// //     },
// //     {
// //       title: "Category",
// //       dataIndex: "category",
// //       width: 140,
// //       render: (c) => <Tag color="blue">{c}</Tag>,
// //     },
// //     {
// //       title: "Published",
// //       dataIndex: "isPublished",
// //       width: 110,
// //       render: (p) => (p ? <Tag color="green">Yes</Tag> : <Tag color="default">Draft</Tag>),
// //     },
// //     {
// //       title: "Author / Date",
// //       dataIndex: "author",
// //       width: 180,
// //       render: (a, row) => (
// //         <div>
// //           <div style={{ fontWeight: 600 }}>{a}</div>
// //           <div style={{ color: "#6b7280", fontSize: 12 }}>{row.publishDate || "—"}</div>
// //         </div>
// //       ),
// //     },
// //     {
// //       title: "Actions",
// //       key: "actions",
// //       width: 140,
// //       render: (_, record) => (
// //         <Space size="middle">
// //           <Button type="text" icon={<EditOutlined />} onClick={() => openEdit(record)}>
// //             Edit
// //           </Button>
// //           <Popconfirm title="Delete this item?" onConfirm={() => handleDelete(record.key)}>
// //             <Button type="text" danger icon={<DeleteOutlined />}>
// //               Delete
// //             </Button>
// //           </Popconfirm>
// //         </Space>
// //       ),
// //     },
// //   ];

// //   // small helper to extract rich content into form before submit
// //   const handleEditorChange = (newContent) => {
// //     form.setFieldsValue({ content: newContent });
// //   };

// //   return (
// //     <div style={{ padding: 18 }}>
// //       <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
// //         <Col xs={24} sm={12}>
// //           <h2 style={{ margin: 0 }}>Featured Blogs</h2>
// //           <div style={{ color: "#6b7280", marginTop: 6 }}>Create and manage featured posts for your SEO blogging site.</div>
// //         </Col>

// //         <Col xs={24} sm={12} style={{ textAlign: "right" }}>
// //           <Button type="primary" icon={<PlusOutlined />} onClick={openNew}>
// //             Add New Featured Blog
// //           </Button>
// //         </Col>
// //       </Row>

// //       <Card bodyStyle={{ padding: 12 }}>
// //         <Table
// //           columns={columns}
// //           dataSource={blogs}
// //           rowKey="key"
// //           pagination={{ pageSize: 6 }}
// //           locale={{ emptyText: "No featured blogs yet — click Add New to create one." }}
// //           responsive
// //         />
// //       </Card>

// //       {/* Modal for Add / Edit */}
// //       <Modal
// //         title={editingKey ? "Edit Featured Blog" : "Add Featured Blog"}
// //         open={isModalOpen}
// //         onCancel={() => {
// //           setIsModalOpen(false);
// //           form.resetFields();
// //           setImagePreview(null);
// //           setEditingKey(null);
// //         }}
// //         footer={null}
// //         width={900}
// //         destroyOnClose
// //       >
// //         <Form
// //           form={form}
// //           layout="vertical"
// //           onFinish={onFinish}
// //           initialValues={{ isPublished: true, tags: [] }}
// //         >
// //           <Row gutter={16}>
// //             <Col xs={24} md={16}>
// //               <Form.Item
// //                 label="Title"
// //                 name="title"
// //                 rules={[{ required: true, message: "Please enter the title" }]}
// //               >
// //                 <Input placeholder="Enter a catchy title" />
// //               </Form.Item>

// //               <Form.Item label="Slug (optional)" name="slug">
// //                 <Input placeholder="Custom slug (auto-generated from title if left empty)" />
// //               </Form.Item>

// //               <Form.Item label="Excerpt / Summary" name="excerpt" rules={[{ required: true, message: "Add an excerpt for SEO and preview." }]}>
// //                 <TextArea rows={3} placeholder="Short summary, shown in previews and meta descriptions" />
// //               </Form.Item>

// //               <Form.Item label="Content" name="content" rules={[{ required: true, message: "Add content for the blog." }]}>
// //                 <JoditEditor
// //                   ref={editorRef}
// //                   value={form.getFieldValue("content") || ""}
// //                   config={{
// //                     readonly: false,
// //                     toolbarSticky: false,
// //                     height: 300,
// //                     showXPathInStatusbar: false,
// //                     toolbarButtonSize: "middle",
// //                     toolbarAdaptive: false,
// //                     buttons: "bold,italic,underline,strikethrough,|,ul,ol,|,link,unlink,image,|,align,|,undo,redo,|,source",
// //                   }}
// //                   onBlur={(newContent) => handleEditorChange(newContent)}
// //                   onChange={(newContent) => {
// //                     /* keep in sync if desired */
// //                   }}
// //                 />
// //               </Form.Item>
// //             </Col>

// //             <Col xs={24} md={8}>
// //               <Card size="small" bordered={false} style={{ background: "#fafafa" }}>
// //                 <Form.Item label="Category" name="category" rules={[{ required: true }]}>
// //                   <Select placeholder="Choose category">
// //                     <Option value="Technology">Technology</Option>
// //                     <Option value="Marketing">Marketing</Option>
// //                     <Option value="SEO">SEO</Option>
// //                     <Option value="Business">Business</Option>
// //                     <Option value="General">General</Option>
// //                   </Select>
// //                 </Form.Item>

// //                 <Form.Item label="Author" name="author">
// //                   <Input placeholder="Author name" />
// //                 </Form.Item>

// //                 <Form.Item label="Publish Date" name="publishDate">
// //                   <DatePicker style={{ width: "100%" }} />
// //                 </Form.Item>

// //                 <Form.Item label="Tags" name="tags">
// //                   <Select mode="tags" placeholder="Add tags (SEO friendly)">
// //                     {/* initial options can be added */}
// //                   </Select>
// //                 </Form.Item>

// //                 <Form.Item label="Featured Image" name="featuredImage">
// //                   <Upload {...uploadProps}>
// //                     <Button icon={<UploadOutlined />}>Upload Image</Button>
// //                   </Upload>

// //                   {imagePreview && (
// //                     <div style={{ marginTop: 12 }}>
// //                       <div style={{ fontSize: 12, color: "#374151", marginBottom: 6 }}>Preview</div>
// //                       <div style={{ borderRadius: 8, overflow: "hidden", width: "100%", height: 140, background: "#111827" }}>
// //                         <img src={imagePreview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
// //                       </div>
// //                       <Button size="small" style={{ marginTop: 8 }} onClick={() => { form.setFieldsValue({ featuredImage: null }); setImagePreview(null); }}>
// //                         Remove image
// //                       </Button>
// //                     </div>
// //                   )}
// //                 </Form.Item>

// //                 <Form.Item label="Publish" name="isPublished" valuePropName="checked">
// //                   <Switch />
// //                 </Form.Item>

// //                 <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
// //                   <Button onClick={() => { setIsModalOpen(false); form.resetFields(); setImagePreview(null); }} >
// //                     Cancel
// //                   </Button>
// //                   <Button type="primary" htmlType="submit" style={{ marginLeft: "auto" }}>
// //                     Save
// //                   </Button>
// //                 </div>
// //               </Card>
// //             </Col>
// //           </Row>
// //         </Form>
// //       </Modal>

// //       {/* Fullscreen save loader */}
// //       {saving && (
// //         <div style={{
// //           position: "fixed",
// //           inset: 0,
// //           background: "rgba(0,0,0,0.6)",
// //           zIndex: 1200,
// //           display: "flex",
// //           alignItems: "center",
// //           justifyContent: "center",
// //         }}>
// //           <Spin size="large" tip="Saving..." />
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// "use client";

// import React, { useState, useRef } from "react";
// import {
//   Row,
//   Col,
//   Card,
//   Button,
//   Modal,
//   Form,
//   Input,
//   Select,
//   DatePicker,
//   Switch,
//   Upload,
//   Tag,
//   Space,
//   Table,
//   Popconfirm,
//   message,
//   Spin,
// } from "antd";
// import {
//   PlusOutlined,
//   UploadOutlined,
//   DeleteOutlined,
//   EditOutlined,
// } from "@ant-design/icons";
// import dynamic from "next/dynamic";
// import moment from "moment";

// // jodit-react is client-side only
// const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

// const { Option } = Select;
// const { TextArea } = Input;

// export default function FeaturedBlogs() {
//   const [form] = Form.useForm();
//   const editorRef = useRef(null);

//   // state
//   const [blogs, setBlogs] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [editingKey, setEditingKey] = useState(null);
//   const [editorContent, setEditorContent] = useState(""); // fix for cursor jump

//   // open modal for new blog
//   const openNew = () => {
//     form.resetFields();
//     setImagePreview(null);
//     setEditingKey(null);
//     setEditorContent("");
//     setIsModalOpen(true);
//   };

//   // open modal for editing
//   const openEdit = (record) => {
//     setEditingKey(record.key);
//     form.setFieldsValue({
//       title: record.title,
//       slug: record.slug,
//       category: record.category,
//       excerpt: record.excerpt,
//       author: record.author,
//       publishDate: record.publishDate ? moment(record.publishDate) : null,
//       tags: record.tags || [],
//       isPublished: record.isPublished,
//       featuredImage: record.featuredImage || null,
//     });
//     setImagePreview(record.featuredImage || null);
//     setEditorContent(record.content || ""); // load content in editor
//     setIsModalOpen(true);
//   };

//   // helper - convert file to base64
//   const getBase64 = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result);
//       reader.onerror = (error) => reject(error);
//     });

//   // upload config
//   const uploadProps = {
//     beforeUpload: async (file) => {
//       if (!file.type.startsWith("image/")) {
//         message.error("Only image files allowed.");
//         return Upload.LIST_IGNORE;
//       }
//       const base64 = await getBase64(file);
//       form.setFieldsValue({ featuredImage: base64 });
//       setImagePreview(base64);
//       return Upload.LIST_IGNORE;
//     },
//     showUploadList: false,
//     accept: "image/*",
//   };

//   // submit form
//   const onFinish = async (values) => {
//     try {
//       setSaving(true);

//       const payload = {
//         key: editingKey ?? Date.now().toString(),
//         title: values.title,
//         slug: values.slug || generateSlug(values.title),
//         category: values.category || "General",
//         excerpt: values.excerpt,
//         author: values.author || "Admin",
//         publishDate: values.publishDate
//           ? values.publishDate.format("YYYY-MM-DD")
//           : null,
//         tags: values.tags || [],
//         featuredImage: values.featuredImage || imagePreview || null,
//         content: editorContent || "", // take from editor state
//         isPublished: !!values.isPublished,
//       };

//       await new Promise((res) => setTimeout(res, 800));

//       setBlogs((prev) => {
//         const exists = prev.find((b) => b.key === payload.key);
//         if (exists) {
//           return prev.map((b) => (b.key === payload.key ? payload : b));
//         }
//         return [payload, ...prev];
//       });

//       message.success(editingKey ? "Blog updated." : "Blog added.");
//       setIsModalOpen(false);
//       form.resetFields();
//       setImagePreview(null);
//       setEditingKey(null);
//       setEditorContent("");
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to save.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // delete handler
//   const handleDelete = (key) => {
//     setBlogs((prev) => prev.filter((b) => b.key !== key));
//     message.success("Blog removed.");
//   };

//   // helper slug
//   const generateSlug = (title = "") =>
//     title
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9\s-]/g, "")
//       .replace(/\s+/g, "-")
//       .slice(0, 80);

//   // table columns
//   const columns = [
//     {
//       title: "Preview",
//       dataIndex: "featuredImage",
//       width: 110,
//       render: (img) =>
//         img ? (
//           <div
//             style={{
//               width: 90,
//               height: 60,
//               overflow: "hidden",
//               borderRadius: 6,
//             }}
//           >
//             <img
//               src={img}
//               alt="featured"
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//             />
//           </div>
//         ) : (
//           <div
//             style={{
//               width: 90,
//               height: 60,
//               borderRadius: 6,
//               background: "#f3f4f6",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: "#9ca3af",
//             }}
//           >
//             No image
//           </div>
//         ),
//     },
//     {
//       title: "Title",
//       dataIndex: "title",
//       render: (t) => <b>{t}</b>,
//       ellipsis: true,
//     },
//     {
//       title: "Category",
//       dataIndex: "category",
//       width: 140,
//       render: (c) => <Tag color="blue">{c}</Tag>,
//     },
//     {
//       title: "Published",
//       dataIndex: "isPublished",
//       width: 110,
//       render: (p) =>
//         p ? <Tag color="green">Yes</Tag> : <Tag color="default">Draft</Tag>,
//     },
//     {
//       title: "Author / Date",
//       dataIndex: "author",
//       width: 180,
//       render: (a, row) => (
//         <div>
//           <div style={{ fontWeight: 600 }}>{a}</div>
//           <div style={{ color: "#6b7280", fontSize: 12 }}>
//             {row.publishDate || "—"}
//           </div>
//         </div>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       width: 140,
//       render: (_, record) => (
//         <Space size="middle">
//           <Button
//             type="text"
//             icon={<EditOutlined />}
//             onClick={() => openEdit(record)}
//           >
//             Edit
//           </Button>
//           <Popconfirm
//             title="Delete this item?"
//             onConfirm={() => handleDelete(record.key)}
//           >
//             <Button type="text" danger icon={<DeleteOutlined />}>
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div style={{ padding: 18 }}>
//       <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
//         <Col xs={24} sm={12}>
//           <h2 style={{ margin: 0 }}>Featured Blogs</h2>
//           <div style={{ color: "#6b7280", marginTop: 6 }}>
//             Create and manage featured posts.
//           </div>
//         </Col>

//         <Col xs={24} sm={12} style={{ textAlign: "right" }}>
//           <Button type="primary" icon={<PlusOutlined />} onClick={openNew}>
//             Add New Featured Blog
//           </Button>
//         </Col>
//       </Row>

//       <Card bodyStyle={{ padding: 12 }}>
//         <Table
//           columns={columns}
//           dataSource={blogs}
//           rowKey="key"
//           pagination={{ pageSize: 6 }}
//           locale={{ emptyText: "No featured blogs yet." }}
//           responsive
//         />
//       </Card>

//       {/* Modal */}
//       <Modal
//         title={editingKey ? "Edit Featured Blog" : "Add Featured Blog"}
//         open={isModalOpen}
//         onCancel={() => {
//           setIsModalOpen(false);
//           form.resetFields();
//           setImagePreview(null);
//           setEditingKey(null);
//           setEditorContent("");
//         }}
//         footer={null}
//         width={900}
//         destroyOnClose
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={onFinish}
//           initialValues={{ isPublished: true, tags: [] }}
//         >
//           <Row gutter={16}>
//             <Col xs={24} md={16}>
//               <Form.Item
//                 label="Title"
//                 name="title"
//                 rules={[{ required: true, message: "Please enter the title" }]}
//               >
//                 <Input placeholder="Enter a catchy title" />
//               </Form.Item>

//               <Form.Item label="Slug (optional)" name="slug">
//                 <Input placeholder="Custom slug (auto-generated if empty)" />
//               </Form.Item>

//               <Form.Item
//                 label="Excerpt / Summary"
//                 name="excerpt"
//                 rules={[{ required: true, message: "Add an excerpt." }]}
//               >
//                 <TextArea rows={3} placeholder="Short summary for SEO" />
//               </Form.Item>

//               <Form.Item
//                 label="Content"
//                 name="content"
//                 rules={[{ required: true, message: "Add content." }]}
//               >
//                 <JoditEditor
//                   ref={editorRef}
//                   defaultValue={editorContent}
//                   config={{
//                     readonly: false,
//                     height: 300,
//                     showXPathInStatusbar: false,
//                     toolbarSticky: false,
//                     toolbarAdaptive: false,
//                     buttons:
//                       "bold,italic,underline,strikethrough,|,ul,ol,|,link,unlink,image,|,align,|,undo,redo,|,source",
//                     style: {
//                       paddingLeft: "18px", // add left spacing
//                     },
//                   }}
//                   onBlur={(newContent) => setEditorContent(newContent)}
//                 />
//               </Form.Item>
//             </Col>

//             <Col xs={24} md={8}>
//               <Card size="small" bordered={false} style={{ background: "#fafafa" }}>
//                 <Form.Item
//                   label="Category"
//                   name="category"
//                   rules={[{ required: true }]}
//                 >
//                   <Select placeholder="Choose category">
//                     <Option value="Technology">Technology</Option>
//                     <Option value="Marketing">Marketing</Option>
//                     <Option value="SEO">SEO</Option>
//                     <Option value="Business">Business</Option>
//                     <Option value="General">General</Option>
//                   </Select>
//                 </Form.Item>

//                 <Form.Item label="Author" name="author">
//                   <Input placeholder="Author name" />
//                 </Form.Item>

//                 <Form.Item label="Publish Date" name="publishDate">
//                   <DatePicker style={{ width: "100%" }} />
//                 </Form.Item>

//                 <Form.Item label="Tags" name="tags">
//                   <Select mode="tags" placeholder="Add tags" />
//                 </Form.Item>

//                 <Form.Item label="Featured Image" name="featuredImage">
//                   <Upload {...uploadProps}>
//                     <Button icon={<UploadOutlined />}>Upload Image</Button>
//                   </Upload>

//                   {imagePreview && (
//                     <div style={{ marginTop: 12 }}>
//                       <div
//                         style={{
//                           borderRadius: 8,
//                           overflow: "hidden",
//                           width: "100%",
//                           height: 140,
//                           background: "#111827",
//                         }}
//                       >
//                         <img
//                           src={imagePreview}
//                           alt="preview"
//                           style={{
//                             width: "100%",
//                             height: "100%",
//                             objectFit: "cover",
//                           }}
//                         />
//                       </div>
//                       <Button
//                         size="small"
//                         style={{ marginTop: 8 }}
//                         onClick={() => {
//                           form.setFieldsValue({ featuredImage: null });
//                           setImagePreview(null);
//                         }}
//                       >
//                         Remove image
//                       </Button>
//                     </div>
//                   )}
//                 </Form.Item>

//                 <Form.Item
//                   label="Publish"
//                   name="isPublished"
//                   valuePropName="checked"
//                 >
//                   <Switch />
//                 </Form.Item>

//                 <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
//                   <Button
//                     onClick={() => {
//                       setIsModalOpen(false);
//                       form.resetFields();
//                       setImagePreview(null);
//                       setEditorContent("");
//                     }}
//                   >
//                     Cancel
//                   </Button>
//                   <Button
//                     type="primary"
//                     htmlType="submit"
//                     style={{ marginLeft: "auto" }}
//                   >
//                     Save
//                   </Button>
//                 </div>
//               </Card>
//             </Col>
//           </Row>
//         </Form>
//       </Modal>

//       {saving && (
//         <div
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.6)",
//             zIndex: 1200,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <Spin size="large" tip="Saving..." />
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import React, { useState, useRef } from "react";
// import {
//   Row,
//   Col,
//   Card,
//   Button,
//   Modal,
//   Form,
//   Input,
//   Select,
//   DatePicker,
//   Switch,
//   Upload,
//   Tag,
//   Space,
//   Table,
//   Popconfirm,
//   message,
//   Spin,
// } from "antd";
// import {
//   PlusOutlined,
//   UploadOutlined,
//   DeleteOutlined,
//   EditOutlined,
// } from "@ant-design/icons";
// import dynamic from "next/dynamic";
// import moment from "moment";

// const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

// const { Option } = Select;
// const { TextArea } = Input;

// export default function FeaturedBlogs() {
//   const [form] = Form.useForm();
//   const editorRef = useRef(null);

//   const [blogs, setBlogs] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [editingKey, setEditingKey] = useState(null);
//   const [editorContent, setEditorContent] = useState("");

//   const openNew = () => {
//     form.resetFields();
//     setImagePreview(null);
//     setEditingKey(null);
//     setEditorContent("");
//     setIsModalOpen(true);
//   };

//   const openEdit = (record) => {
//     setEditingKey(record.key);
//     form.setFieldsValue({
//       title: record.title,
//       slug: record.slug,
//       category: record.category,
//       excerpt: record.excerpt,
//       author: record.author,
//       publishDate: record.publishDate ? moment(record.publishDate) : null,
//       tags: record.tags || [],
//       isPublished: record.isPublished,
//       featuredImage: record.featuredImage || null,
//     });
//     setImagePreview(record.featuredImage || null);
//     setEditorContent(record.content || "");
//     setIsModalOpen(true);
//   };

//   const getBase64 = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result);
//       reader.onerror = (error) => reject(error);
//     });

//   const uploadProps = {
//     beforeUpload: async (file) => {
//       if (!file.type.startsWith("image/")) {
//         message.error("Only image files allowed.");
//         return Upload.LIST_IGNORE;
//       }
//       const base64 = await getBase64(file);
//       form.setFieldsValue({ featuredImage: base64 });
//       setImagePreview(base64);
//       return Upload.LIST_IGNORE;
//     },
//     showUploadList: false,
//     accept: "image/*",
//   };

//   const onFinish = async (values) => {
//     try {
//       setSaving(true);

//       const payload = {
//         key: editingKey ?? Date.now().toString(),
//         title: values.title,
//         slug: values.slug || generateSlug(values.title),
//         category: values.category || "General",
//         excerpt: values.excerpt,
//         author: values.author || "Admin",
//         publishDate: values.publishDate
//           ? values.publishDate.format("YYYY-MM-DD")
//           : null,
//         tags: values.tags || [],
//         featuredImage: values.featuredImage || imagePreview || null,
//         content: editorContent || "",
//         isPublished: !!values.isPublished,
//       };

//       await new Promise((res) => setTimeout(res, 800));

//       setBlogs((prev) => {
//         const exists = prev.find((b) => b.key === payload.key);
//         if (exists) {
//           return prev.map((b) => (b.key === payload.key ? payload : b));
//         }
//         return [payload, ...prev];
//       });

//       message.success(editingKey ? "Blog updated." : "Blog added.");
//       setIsModalOpen(false);
//       form.resetFields();
//       setImagePreview(null);
//       setEditingKey(null);
//       setEditorContent("");
//     } catch (err) {
//       console.error(err);
//       message.error("Failed to save.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = (key) => {
//     setBlogs((prev) => prev.filter((b) => b.key !== key));
//     message.success("Blog removed.");
//   };

//   const generateSlug = (title = "") =>
//     title
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9\s-]/g, "")
//       .replace(/\s+/g, "-")
//       .slice(0, 80);

//   const columns = [
//     {
//       title: "Preview",
//       dataIndex: "featuredImage",
//       width: 110,
//       render: (img) =>
//         img ? (
//           <div
//             style={{
//               width: 90,
//               height: 60,
//               overflow: "hidden",
//               borderRadius: 6,
//             }}
//           >
//             <img
//               src={img}
//               alt="featured"
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//             />
//           </div>
//         ) : (
//           <div
//             style={{
//               width: 90,
//               height: 60,
//               borderRadius: 6,
//               background: "#f3f4f6",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: "#9ca3af",
//             }}
//           >
//             No image
//           </div>
//         ),
//     },
//     {
//       title: "Title",
//       dataIndex: "title",
//       render: (t) => <b>{t}</b>,
//       ellipsis: true,
//     },
//     {
//       title: "Category",
//       dataIndex: "category",
//       width: 140,
//       render: (c) => <Tag color="blue">{c}</Tag>,
//     },
//     {
//       title: "Published",
//       dataIndex: "isPublished",
//       width: 110,
//       render: (p) =>
//         p ? <Tag color="green">Yes</Tag> : <Tag color="default">Draft</Tag>,
//     },
//     {
//       title: "Author / Date",
//       dataIndex: "author",
//       width: 180,
//       render: (a, row) => (
//         <div>
//           <div style={{ fontWeight: 600 }}>{a}</div>
//           <div style={{ color: "#6b7280", fontSize: 12 }}>
//             {row.publishDate || "—"}
//           </div>
//         </div>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       width: 140,
//       render: (_, record) => (
//         <Space size="middle">
//           <Button
//             type="text"
//             icon={<EditOutlined />}
//             onClick={() => openEdit(record)}
//           >
//             Edit
//           </Button>
//           <Popconfirm
//             title="Delete this item?"
//             onConfirm={() => handleDelete(record.key)}
//           >
//             <Button type="text" danger icon={<DeleteOutlined />}>
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div style={{ padding: 18 }}>
//       <style>{`
//         /* ✅ Fix list spacing */
//         .jodit-wysiwyg ul,
//         .jodit-wysiwyg ol {
//           margin-left: 24px !important;
//           padding-left: 24px !important;
//         }

//         .jodit-wysiwyg li {
//           margin: 6px 0;
//         }
//       `}</style>

//       <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
//         <Col xs={24} sm={12}>
//           <h2 style={{ margin: 0 }}>Featured Blogs</h2>
//           <div style={{ color: "#6b7280", marginTop: 6 }}>
//             Create and manage featured posts.
//           </div>
//         </Col>

//         <Col xs={24} sm={12} style={{ textAlign: "right" }}>
//           <Button type="primary" icon={<PlusOutlined />} onClick={openNew}>
//             Add New Featured Blog
//           </Button>
//         </Col>
//       </Row>

//       <Card bodyStyle={{ padding: 12 }}>
//         <Table
//           columns={columns}
//           dataSource={blogs}
//           rowKey="key"
//           pagination={{ pageSize: 6 }}
//           locale={{ emptyText: "No featured blogs yet." }}
//           responsive
//         />
//       </Card>

//       {/* Modal */}
//       <Modal
//         title={editingKey ? "Edit Featured Blog" : "Add Featured Blog"}
//         open={isModalOpen}
//         onCancel={() => {
//           setIsModalOpen(false);
//           form.resetFields();
//           setImagePreview(null);
//           setEditingKey(null);
//           setEditorContent("");
//         }}
//         footer={null}
//         width={900}
//         destroyOnClose
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={onFinish}
//           initialValues={{ isPublished: true, tags: [] }}
//         >
//           <Row gutter={16}>
//             <Col xs={24} md={16}>
//               <Form.Item
//                 label="Title"
//                 name="title"
//                 rules={[{ required: true, message: "Please enter the title" }]}
//               >
//                 <Input placeholder="Enter a catchy title" />
//               </Form.Item>

//               <Form.Item label="Slug (optional)" name="slug">
//                 <Input placeholder="Custom slug (auto-generated if empty)" />
//               </Form.Item>

//               <Form.Item
//                 label="Excerpt / Summary"
//                 name="excerpt"
//                 rules={[{ required: true, message: "Add an excerpt." }]}
//               >
//                 <TextArea rows={3} placeholder="Short summary for SEO" />
//               </Form.Item>

//               <Form.Item
//                 label="Content"
//                 name="content"
//                 rules={[{ required: true, message: "Add content." }]}
//               >
//                 <JoditEditor
//                   ref={editorRef}
//                   value={editorContent}
//                   config={{
//                     readonly: false,
//                     height: 300,
//                     toolbarSticky: false,
//                     toolbarAdaptive: false,
//                     showXPathInStatusbar: false,
//                     buttons:
//                       "bold,italic,underline,strikethrough,|,ul,ol,outdent,indent,|,link,unlink,image,|,align,|,undo,redo,|,source",
//                   }}
//                   onBlur={(newContent) => setEditorContent(newContent)}
//                 />
//               </Form.Item>
//             </Col>

//             <Col xs={24} md={8}>
//               <Card
//                 size="small"
//                 bordered={false}
//                 style={{ background: "#fafafa" }}
//               >
//                 <Form.Item
//                   label="Category"
//                   name="category"
//                   rules={[{ required: true }]}
//                 >
//                   <Select placeholder="Choose category">
//                     <Option value="Technology">Technology</Option>
//                     <Option value="Marketing">Marketing</Option>
//                     <Option value="SEO">SEO</Option>
//                     <Option value="Business">Business</Option>
//                     <Option value="General">General</Option>
//                   </Select>
//                 </Form.Item>

//                 <Form.Item label="Author" name="author">
//                   <Input placeholder="Author name" />
//                 </Form.Item>

//                 <Form.Item label="Publish Date" name="publishDate">
//                   <DatePicker style={{ width: "100%" }} />
//                 </Form.Item>

//                 <Form.Item label="Tags" name="tags">
//                   <Select mode="tags" placeholder="Add tags" />
//                 </Form.Item>

//                 <Form.Item label="Featured Image" name="featuredImage">
//                   <Upload {...uploadProps}>
//                     <Button icon={<UploadOutlined />}>Upload Image</Button>
//                   </Upload>

//                   {imagePreview && (
//                     <div style={{ marginTop: 12 }}>
//                       <div
//                         style={{
//                           borderRadius: 8,
//                           overflow: "hidden",
//                           width: "100%",
//                           height: 140,
//                           background: "#111827",
//                         }}
//                       >
//                         <img
//                           src={imagePreview}
//                           alt="preview"
//                           style={{
//                             width: "100%",
//                             height: "100%",
//                             objectFit: "cover",
//                           }}
//                         />
//                       </div>
//                       <Button
//                         size="small"
//                         style={{ marginTop: 8 }}
//                         onClick={() => {
//                           form.setFieldsValue({ featuredImage: null });
//                           setImagePreview(null);
//                         }}
//                       >
//                         Remove image
//                       </Button>
//                     </div>
//                   )}
//                 </Form.Item>

//                 <Form.Item
//                   label="Publish"
//                   name="isPublished"
//                   valuePropName="checked"
//                 >
//                   <Switch />
//                 </Form.Item>

//                 <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
//                   <Button
//                     onClick={() => {
//                       setIsModalOpen(false);
//                       form.resetFields();
//                       setImagePreview(null);
//                       setEditorContent("");
//                     }}
//                   >
//                     Cancel
//                   </Button>
//                   <Button
//                     type="primary"
//                     htmlType="submit"
//                     style={{ marginLeft: "auto" }}
//                   >
//                     Save
//                   </Button>
//                 </div>
//               </Card>
//             </Col>
//           </Row>
//         </Form>
//       </Modal>

//       {saving && (
//         <div
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.6)",
//             zIndex: 1200,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <Spin size="large" tip="Saving..." />
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Switch,
  Upload,
  Tag,
  Space,
  Table,
  Popconfirm,
  message,
  Spin,
} from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  DeleteOutlined,
  EditOutlined,
} from "@ant-design/icons";
import dynamic from "next/dynamic";
import moment from "moment";

const { Option } = Select;
const { TextArea } = Input;

// ✅ Jodit ko dynamic load
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

// ✅ Uncontrolled wrapper for smooth typing
const JoditUncontrolled = ({ value, onChange }) => {
  const editorRef = useRef(null);
  const localValue = useRef(value);

  // Sync external value when editing existing blog
  useEffect(() => {
    if (editorRef.current && value !== localValue.current) {
      editorRef.current.value = value;
      localValue.current = value;
    }
  }, [value]);

  return (
    <JoditEditor
      ref={editorRef}
      defaultValue={value}
      config={{
        readonly: false,
        height: 300,
        toolbarSticky: false,
        toolbarAdaptive: false,
        showXPathInStatusbar: false,
        buttons:
          "bold,italic,underline,strikethrough,|,ul,ol,outdent,indent,|,link,unlink,image,|,align,|,undo,redo,|,source",
      }}
      onBlur={(newContent) => {
        localValue.current = newContent;
        onChange(newContent);
      }}
      onChange={(newContent) => {
        // Debounced updates for smoother performance
        localValue.current = newContent;
      }}
    />
  );
};

export default function FeaturedBlogs() {
  const [form] = Form.useForm();

  const [blogs, setBlogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [editingKey, setEditingKey] = useState(null);
  const [editorContent, setEditorContent] = useState("");

  const openNew = () => {
    form.resetFields();
    setImagePreview(null);
    setEditingKey(null);
    setEditorContent("");
    setIsModalOpen(true);
  };

  const openEdit = (record) => {
    setEditingKey(record.key);
    form.setFieldsValue({
      title: record.title,
      slug: record.slug,
      category: record.category,
      excerpt: record.excerpt,
      author: record.author,
      publishDate: record.publishDate ? moment(record.publishDate) : null,
      tags: record.tags || [],
      isPublished: record.isPublished,
      featuredImage: record.featuredImage || null,
    });
    setImagePreview(record.featuredImage || null);
    setEditorContent(record.content || "");
    setIsModalOpen(true);
  };

  const getBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const uploadProps = {
    beforeUpload: async (file) => {
      if (!file.type.startsWith("image/")) {
        message.error("Only image files allowed.");
        return Upload.LIST_IGNORE;
      }
      const base64 = await getBase64(file);
      form.setFieldsValue({ featuredImage: base64 });
      setImagePreview(base64);
      return Upload.LIST_IGNORE;
    },
    showUploadList: false,
    accept: "image/*",
  };

  const onFinish = async (values) => {
    try {
      setSaving(true);

      const payload = {
        key: editingKey ?? Date.now().toString(),
        title: values.title,
        slug: values.slug || generateSlug(values.title),
        category: values.category || "General",
        excerpt: values.excerpt,
        author: values.author || "Admin",
        publishDate: values.publishDate
          ? values.publishDate.format("YYYY-MM-DD")
          : null,
        tags: values.tags || [],
        featuredImage: values.featuredImage || imagePreview || null,
        content: editorContent || "",
        isPublished: !!values.isPublished,
      };

      await new Promise((res) => setTimeout(res, 800));

      setBlogs((prev) => {
        const exists = prev.find((b) => b.key === payload.key);
        if (exists) {
          return prev.map((b) => (b.key === payload.key ? payload : b));
        }
        return [payload, ...prev];
      });

      message.success(editingKey ? "Blog updated." : "Blog added.");
      setIsModalOpen(false);
      form.resetFields();
      setImagePreview(null);
      setEditingKey(null);
      setEditorContent("");
    } catch (err) {
      console.error(err);
      message.error("Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (key) => {
    setBlogs((prev) => prev.filter((b) => b.key !== key));
    message.success("Blog removed.");
  };

  const generateSlug = (title = "") =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 80);

  const columns = [
    {
      title: "Preview",
      dataIndex: "featuredImage",
      width: 110,
      render: (img) =>
        img ? (
          <div
            style={{
              width: 90,
              height: 60,
              overflow: "hidden",
              borderRadius: 6,
            }}
          >
            <img
              src={img}
              alt="featured"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ) : (
          <div
            style={{
              width: 90,
              height: 60,
              borderRadius: 6,
              background: "#f3f4f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9ca3af",
            }}
          >
            No image
          </div>
        ),
    },
    {
      title: "Title",
      dataIndex: "title",
      render: (t) => <b>{t}</b>,
      ellipsis: true,
    },
    {
      title: "Category",
      dataIndex: "category",
      width: 140,
      render: (c) => <Tag color="blue">{c}</Tag>,
    },
    {
      title: "Published",
      dataIndex: "isPublished",
      width: 110,
      render: (p) =>
        p ? <Tag color="green">Yes</Tag> : <Tag color="default">Draft</Tag>,
    },
    {
      title: "Author / Date",
      dataIndex: "author",
      width: 180,
      render: (a, row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{a}</div>
          <div style={{ color: "#6b7280", fontSize: 12 }}>
            {row.publishDate || "—"}
          </div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 140,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => openEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete this item?"
            onConfirm={() => handleDelete(record.key)}
          >
            <Button type="text" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 18 }}>
      <style>{`
        /* ✅ Fix list spacing */
        .jodit-wysiwyg ul,
        .jodit-wysiwyg ol {
          margin-left: 24px !important;
          padding-left: 24px !important;
        }

        .jodit-wysiwyg li {
          margin: 6px 0;
        }
      `}</style>

      <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12}>
          <h2 style={{ margin: 0 }}>Featured Blogs</h2>
          <div style={{ color: "#6b7280", marginTop: 6 }}>
            Create and manage featured posts.
          </div>
        </Col>

        <Col xs={24} sm={12} style={{ textAlign: "right" }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={openNew}>
            Add New Featured Blog
          </Button>
        </Col>
      </Row>

      <Card bodyStyle={{ padding: 12 }}>
        <Table
          columns={columns}
          dataSource={blogs}
          rowKey="key"
          pagination={{ pageSize: 6 }}
          locale={{ emptyText: "No featured blogs yet." }}
          responsive
        />
      </Card>

      {/* Modal */}
      <Modal
        title={editingKey ? "Edit Featured Blog" : "Add Featured Blog"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setImagePreview(null);
          setEditingKey(null);
          setEditorContent("");
        }}
        footer={null}
        width={900}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ isPublished: true, tags: [] }}
        >
          <Row gutter={16}>
            <Col xs={24} md={16}>
              <Form.Item
                label="Title"
                name="title"
                rules={[{ required: true, message: "Please enter the title" }]}
              >
                <Input placeholder="Enter a catchy title" />
              </Form.Item>

              <Form.Item label="Slug (optional)" name="slug">
                <Input placeholder="Custom slug (auto-generated if empty)" />
              </Form.Item>

              <Form.Item
                label="Excerpt / Summary"
                name="excerpt"
                rules={[{ required: true, message: "Add an excerpt." }]}
              >
                <TextArea rows={3} placeholder="Short summary for SEO" />
              </Form.Item>

              <Form.Item
                label="Content"
                name="content"
                rules={[{ required: true, message: "Add content." }]}
              >
                <JoditUncontrolled
                  value={editorContent}
                  onChange={setEditorContent}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Card
                size="small"
                bordered={false}
                style={{ background: "#fafafa" }}
              >
                <Form.Item
                  label="Category"
                  name="category"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Choose category">
                    <Option value="Technology">Technology</Option>
                    <Option value="Marketing">Marketing</Option>
                    <Option value="SEO">SEO</Option>
                    <Option value="Business">Business</Option>
                    <Option value="General">General</Option>
                  </Select>
                </Form.Item>

                <Form.Item label="Author" name="author">
                  <Input placeholder="Author name" />
                </Form.Item>

                <Form.Item label="Publish Date" name="publishDate">
                  <DatePicker style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item label="Tags" name="tags">
                  <Select mode="tags" placeholder="Add tags" />
                </Form.Item>

                <Form.Item label="Featured Image" name="featuredImage">
                  <Upload {...uploadProps}>
                    <Button icon={<UploadOutlined />}>Upload Image</Button>
                  </Upload>

                  {imagePreview && (
                    <div style={{ marginTop: 12 }}>
                      <div
                        style={{
                          borderRadius: 8,
                          overflow: "hidden",
                          width: "100%",
                          height: 140,
                          background: "#111827",
                        }}
                      >
                        <img
                          src={imagePreview}
                          alt="preview"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </div>
                      <Button
                        size="small"
                        style={{ marginTop: 8 }}
                        onClick={() => {
                          form.setFieldsValue({ featuredImage: null });
                          setImagePreview(null);
                        }}
                      >
                        Remove image
                      </Button>
                    </div>
                  )}
                </Form.Item>

                <Form.Item
                  label="Publish"
                  name="isPublished"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>

                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <Button
                    onClick={() => {
                      setIsModalOpen(false);
                      form.resetFields();
                      setImagePreview(null);
                      setEditorContent("");
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    style={{ marginLeft: "auto" }}
                  >
                    Save
                  </Button>
                </div>
              </Card>
            </Col>
          </Row>
        </Form>
      </Modal>

      {saving && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 1200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Spin size="large" tip="Saving..." />
        </div>
      )}
    </div>
  );
}
