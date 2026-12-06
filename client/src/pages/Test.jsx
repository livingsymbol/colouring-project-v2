import { useParams } from "react-router-dom";
import useGetContent from "../hooks/useGetContent";
import { useLocale } from "../context/LocaleContext";
import Heading from "../components/Heading";
import { Loader2 } from "lucide-react";
import Tabs from "../components/Tabs";
import { useUiText } from "../utils/uiText";
import ResolveCustomTabContent from "../components/ResolveCustomTabContent";

function Renderer({ content, hasCustomTabContent = false, customTabKey = null }) {
    return (
        <>
            <div
                className="w-full my-4 text-[#404040] text-base sm:text-lg leading-relaxed ProseMirror"
                dangerouslySetInnerHTML={{ __html: content }}
            />
            {hasCustomTabContent &&
                <>
                    <ResolveCustomTabContent customTabKey={customTabKey} />
                </>
            }
        </>
    );
}

export default function Test() {
    const { slug: paramSlug } = useParams();
    const slug = paramSlug || ""; // fallback

    const { locale } = useLocale();
    const { page, loading, error } = useGetContent(slug, locale);
    const ui = useUiText();

    if (loading) {
        return (
            <div className="flex justify-center items-center gap-x-4">
                <Loader2 className="animate-spin text-[#404040]" size={32} />
                {ui("loading")}
            </div>
        );
    }

    if (error) return <p>{ui("error")} {error === "Page not found" ? ui("pageNotFound") : error}</p>;

    if (!page) {
        return <p>{ui("pageNotFound")}</p>;
    }

    if (!page.tabs || !Array.isArray(page.tabs)) {
        return <p>Page data is incomplete</p>;
    }

    const tabsData =
        page.tabs.map((tab, idx) => ({
            key: `${slug}-tab-${idx}-${tab.label}`,
            label: tab.label,
            content: <Renderer content={tab.content} hasCustomTabContent={tab.hasCustomTabContent} customTabKey={tab.customTabKey} />,
        }))

    return (
        <div>
            <Heading>{page.title}</Heading>

            <div className="p-2 sm:p-4">
                {page.content && <Renderer content={page.content} />}
            </div>

            <br />

            <Tabs items={tabsData} />
        </div>
    );
}
