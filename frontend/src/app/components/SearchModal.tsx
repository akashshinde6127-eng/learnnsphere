import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { Search, X, BookOpen } from "lucide-react";
import { subjects } from "../data/subjects";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (!query.trim()) return [];

    const searchQuery = query.toLowerCase();
    const matches: Array<{
      type: "subject" | "topic";
      subject: string;
      subjectId: string;
      title: string;
      topicId?: string;
    }> = [];

    subjects.forEach((subject) => {
      if (subject.name.toLowerCase().includes(searchQuery)) {
        matches.push({
          type: "subject",
          subject: subject.name,
          subjectId: subject.id,
          title: subject.name,
        });
      }

      subject.topics.forEach((topic) => {
        if (
          topic.title.toLowerCase().includes(searchQuery) ||
          topic.description.toLowerCase().includes(searchQuery)
        ) {
          matches.push({
            type: "topic",
            subject: subject.name,
            subjectId: subject.id,
            title: topic.title,
            topicId: topic.id,
          });
        }
      });
    });

    return matches.slice(0, 10);
  }, [query]);

  const handleSelect = (result: typeof results[0]) => {
    if (result.type === "subject") {
      navigate(`/subject/${result.subjectId}`);
    } else {
      navigate(`/subject/${result.subjectId}/topic/${result.topicId}`);
    }
    onClose();
    setQuery("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search subjects and topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 outline-none bg-transparent"
            autoFocus
          />
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {results.length === 0 && query.trim() && (
            <div className="px-4 py-8 text-center text-slate-500">
              No results found for "{query}"
            </div>
          )}

          {results.length === 0 && !query.trim() && (
            <div className="px-4 py-8 text-center text-slate-500">
              Start typing to search...
            </div>
          )}

          {results.map((result, index) => (
            <button
              key={index}
              onClick={() => handleSelect(result)}
              className="w-full px-4 py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors text-left"
            >
              <BookOpen className="w-5 h-5 text-indigo-500 mt-0.5" />
              <div>
                <div>{result.title}</div>
                <div className="text-sm text-slate-500">{result.subject}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
