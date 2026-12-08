
"use client";

export default function Review({
  service,
  provider,
  date,
  slot,
  form,
  onEdit,
  money,
  formatTime,
}) {
  const blocks = [
    {
      title: "Service",
      edit: 0,
      lines: [
        `${service.name} (${service.duration} min)`,
        money(service.price),
      ],
    },
    {
      title: "Provider",
      edit: 1,
      lines: [provider.name, provider.role],
    },
    {
      title: "Date and time",
      edit: 2,
      lines: [date, formatTime(slot)],
    },
    {
      title: "Your details",
      edit: 3,
      lines: [
        form.name,
        `+91 ${form.phone}`,
        form.email,
        form.notes,
      ].filter(Boolean),
    },
  ];

  return (
    <div className="space-y-3">
      {blocks.map((block) => (
        <div
          key={block.title}
          className="flex items-start justify-between gap-4 rounded-md border border-[#DAE2EC] p-4"
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-500">
              {block.title}
            </p>

            {block.lines.map((line, i) => (
              <p
                key={i}
                className={`break-words ${
                  i === 0
                    ? "mt-1 font-bold text-slate-900"
                    : "text-sm text-slate-600"
                }`}
              >
                {line}
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onEdit(block.edit)}
            className="shrink-0 text-sm font-semibold text-[#134a8e] hover:underline"
          >
            Edit
          </button>
        </div>
      ))}

      <p className="rounded-md bg-[#f3f7fd] px-4 py-3 text-[13px] leading-relaxed text-slate-600">
        You pay{" "}
        <span className="font-semibold text-slate-900">
          {money(service.price)}
        </span>{" "}
        at the venue. Free cancellation up to 2 hours before your slot.
      </p>
    </div>
  );
}
