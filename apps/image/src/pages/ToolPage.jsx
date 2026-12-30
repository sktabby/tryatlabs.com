import { useParams } from "react-router-dom";
import { SITE } from "../app/site.config.js";
import ToolGuide from "../components/ToolGuide.jsx";
import { SeoHead } from "../seo/SeoHead.jsx";
import { toolJsonLd } from "../seo/jsonld.js";
import { IMAGE_TOOLS } from "../tools/index.jsx";
import { TOOL_CONTENT } from "../tools/toolContent.js";
import NotFound from "./NotFound.jsx";

export default function ToolPage() {
  const { slug } = useParams();
  const tool = IMAGE_TOOLS.find((t) => t.key === slug);
  if (!tool) return <NotFound />;

  const Component = tool.component;
  const content = TOOL_CONTENT[tool.key];
  return (
    <>
      <SeoHead
        title={`${content.seoTitle} | ${SITE.productName}`}
        description={content.seoDescription}
        path={`/${tool.key}`}
        jsonLd={toolJsonLd({ name: tool.name, description: content.seoDescription, path: `/${tool.key}` })}
      />
      <Component key={tool.key} />
      <div className="container">
        <ToolGuide name={tool.name} content={content} />
      </div>
    </>
  );
}
