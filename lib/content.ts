/**
 * Normalized, typed content for the video_upscaler showcase.
 * All display text is UTF-8 (— → × ↓ ≤ – are used directly).
 */

export type Evidence = "Code" | "Measured" | "Code + Measured" | "Gap";

export const navLinks = [
  { label: "Upscale", href: "/#upscale" },
  { label: "Architecture", href: "/#architecture" },
  { label: "CLI", href: "/#cli" },
  { label: "Benchmarks", href: "/#benchmarks" },
  { label: "Verification", href: "/#verification" },
  { label: "Limitations", href: "/#limitations" },
] as const;

export const hero = {
  eyebrow: "video_upscaler v1.1.0 · Windows x64 CLI",
  title: "Native FFmpeg upscaling to 4K and 8K.",
  lead: "A native C++20 CLI built directly on the FFmpeg C API. Upscale video to 720p, 1080p, 2K, 4K, 8K, or custom dimensions with hardware-first encoder probing, automatic CPU fallback, audio and subtitle handling, and atomic output replacement. Zero subprocess or shell calls.",
  primaryCta: "Download v1.1.0",
  secondaryCta: "Read the CLI reference",
} as const;

export const heroStats = [
  {
    value: "4,834",
    label: "audited lines",
    detail: "11 .cpp · 12 .hpp · CMake",
  },
  {
    value: "3.40 MB",
    label: "release executable",
    detail: "3,402,453 bytes · PE32+ x86-64",
  },
  {
    value: "45.05 MB",
    label: "portable archive",
    detail: "8 files · 45,050,126 bytes",
  },
] as const;

export const heroPreviewFacts = [
  "QSV 6.97× vs CPU",
  "CRF 18 default / 20 --fast",
  "Zero subprocess",
] as const;

export const heroPipeline = [
  { step: "01", label: "Input 360p" },
  { step: "02", label: "Probe & Plan" },
  { step: "03", label: "NVENC/QSV/AMF" },
  { step: "04", label: "CPU fallback" },
  { step: "05", label: "Lanczos scale" },
  { step: "06", label: "Atomic MP4/MKV 4K" },
] as const;

export const upscaleDemo = {
  eyebrow: "Resolution demo",
  title: "360p in. 4K out. Drag to compare.",
  description:
    "The left side renders the 360p source at coarse pixel scale; the right side renders the same scene with the fine detail a 4K Lanczos pass targets. An illustrative comparison, not a measured frame.",
  note: "The real pipeline decodes on the CPU, scales with libswscale Lanczos flags, and keeps the encoder hardware-first.",
} as const;

export const upscaleFacts = [
  { label: "Scale", value: "6×", detail: "640×360 → 4K" },
  { label: "Kernel", value: "Lanczos", detail: "libswscale" },
  { label: "Pipeline", value: "CPU", detail: "decode + scale" },
] as const;

export const releaseHashes = [
  {
    label: "video_upscaler.exe",
    meta: "3,402,453 bytes",
    hash: "09829977C6E2C9A34A35B542052D549551337F6F94748D020A56F6AFD1D5D948",
  },
  {
    label: "video_upscaler_win64.7z",
    meta: "45,050,126 bytes · 8 files",
    hash: "DDEDCE16C01E6650638CA30706CF84DA2583D7AE7CBF900E0B2BB95D2431DA3E",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Architecture                                                        */
/* ------------------------------------------------------------------ */

export type ArchitectureNode = {
  id: string;
  file: string;
  role: string;
  brief: string;
  responsibility: string;
};

export const architectureChain: ArchitectureNode[] = [
  {
    id: "main",
    file: "main.cpp",
    role: "Entry",
    brief: "UTF-16 args, console setup, exit-code mapping",
    responsibility:
      "Collects UTF-16 arguments, configures the console and signal handlers, and maps failures to exit codes.",
  },
  {
    id: "cli",
    file: "cli.cpp",
    role: "Parse",
    brief: "Parses flags, applies --fast defaults, validates input",
    responsibility:
      "Parses options and aliases, applies --fast defaults, and validates paths, ranges, and conflicting flags.",
  },
  {
    id: "pipeline",
    file: "pipeline.cpp",
    role: "Orchestrate",
    brief: "Owns planning, packet routing, muxing, finalization",
    responsibility:
      "Plans resolution, audio, and subtitles; probes an encoder; routes packets; muxes; and finalizes output.",
  },
];

export const architectureBranches: ArchitectureNode[] = [
  {
    id: "input-media",
    file: "input_media.cpp",
    role: "Demux",
    brief: "Opens demuxer, selects video stream, reads metadata",
    responsibility:
      "Opens the demuxer with interrupt handling, selects the video stream, and reads source metadata.",
  },
  {
    id: "resolution",
    file: "resolution.cpp",
    role: "Plan size",
    brief: "Computes aspect-aware output dimensions",
    responsibility:
      "Computes aspect-aware dimensions from presets or custom width and height with even rounding.",
  },
  {
    id: "encoder",
    file: "encoder.cpp",
    role: "Select backend",
    brief: "Probes NVENC → QSV → AMF → CPU with fallback",
    responsibility:
      "Orders NVENC → QSV → AMF → CPU, probes candidates with a black frame, and falls back on failure.",
  },
  {
    id: "video-pipeline",
    file: "video_pipeline.cpp",
    role: "Decode & scale",
    brief: "Decodes, Lanczos-scales, submits frames, drains packets",
    responsibility:
      "Decodes on the CPU, scales with libswscale Lanczos flags, submits frames, and drains packets.",
  },
  {
    id: "audio-pipeline",
    file: "audio_pipeline.cpp",
    role: "Audio plan",
    brief: "Stream-copies audio or resamples and transcodes to AAC",
    responsibility:
      "Stream-copies accepted audio or resamples and transcodes the fallback to AAC.",
  },
  {
    id: "muxer",
    file: "muxer.cpp",
    role: "Mux & replace",
    brief: "Writes temp file, applies +faststart, replaces atomically",
    responsibility:
      "Writes a same-directory temp file, applies +faststart, and replaces the destination atomically.",
  },
  {
    id: "progress",
    file: "progress.cpp",
    role: "Report",
    brief: "Renders throttled progress with FPS and ETA",
    responsibility:
      "Renders terminal-aware progress with FPS and ETA on stderr at most every 100 ms.",
  },
  {
    id: "subtitles",
    file: "subtitles",
    role: "Subtitle copy",
    brief: "Copies supported subtitle streams, warns on skips",
    responsibility:
      "Copies supported subtitle streams through the muxer and skips unsupported streams with a warning.",
  },
];

export type ModuleRow = {
  file: string;
  lines: number;
  responsibility: string;
};

export const moduleRows: ModuleRow[] = [
  {
    file: "src/main.cpp",
    lines: 158,
    responsibility:
      "UTF-16 argument collection, UTF-8 console setup, signal installation, top-level exception and exit-code mapping.",
  },
  {
    file: "src/cli.cpp",
    lines: 462,
    responsibility:
      "Option parsing, aliases, --fast defaulting, positional mapping, validation, help and version text.",
  },
  {
    file: "src/common.cpp",
    lines: 139,
    responsibility:
      "Logging helpers, interruption state, duration and byte formatting, shared string helpers.",
  },
  {
    file: "src/resolution.cpp",
    lines: 199,
    responsibility:
      "Preset lookup, aspect-aware fit, even-dimension rounding, stretch and exact-dimension modes.",
  },
  {
    file: "src/encoder.cpp",
    lines: 521,
    responsibility:
      "Candidate ordering, pixel-format filtering, option mapping per backend, black-frame probe, and CPU fallback.",
  },
  {
    file: "src/muxer.cpp",
    lines: 459,
    responsibility:
      "Container setup, temporary file naming, metadata and streams, faststart, interleaving, trailer, and atomic replace.",
  },
  {
    file: "src/input_media.cpp",
    lines: 227,
    responsibility:
      "Demuxer open with interrupt handling, stream selection, video metadata, duration and frame-count estimation.",
  },
  {
    file: "src/video_pipeline.cpp",
    lines: 361,
    responsibility:
      "Video decoder, libswscale Lanczos conversion, timestamp handling, encoder submission, and flush.",
  },
  {
    file: "src/audio_pipeline.cpp",
    lines: 878,
    responsibility:
      "Audio stream planning, stream copy, AAC transcoding, resampling, FIFO buffering, timestamps, and flush.",
  },
  {
    file: "src/progress.cpp",
    lines: 133,
    responsibility:
      "Terminal-aware progress rendering on stderr, FPS and ETA calculation, final progress line.",
  },
  {
    file: "src/pipeline.cpp",
    lines: 302,
    responsibility:
      "End-to-end orchestration, dry-run short circuit, packet dispatch, subtitle copy, and finish summary.",
  },
];

export const engineeringDecisions = [
  {
    title: "Zero subprocess, provable",
    body: "A repository-wide scan for process-launch APIs found one hit: std::system_category() at src/muxer.cpp:440, used to format a Windows error code from GetLastError().",
    ref: "src/muxer.cpp:440",
  },
  {
    title: "Atomic output replacement",
    body: "Output is written to <stem>.upscaling-<time>.ext in the destination directory, then moved over the destination with MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH. Failure paths remove the temp file.",
    ref: "src/muxer.cpp",
  },
  {
    title: "Backend-specific CRF semantics",
    body: "The numeric CRF maps to libx264/libx265 crf, NVENC cq, QSV global_quality, or AMF CQP. The same value is not a cross-backend quality guarantee.",
    ref: "src/encoder.cpp",
  },
  {
    title: "Unicode paths and clean cancellation",
    body: "UTF-16 command-line arguments are converted to UTF-8 for FFmpeg and filesystem calls. Ctrl+C sets an interrupt flag, unwinds cleanly, removes temp files, and exits 130.",
    ref: "src/main.cpp, src/common.cpp",
  },
] as const;

export type BackendSemantics = {
  backend: string;
  speed: string;
  quality: string;
  extra: string;
};

export const backendSemantics: BackendSemantics[] = [
  {
    backend: "libx264 / libx265",
    speed: "Passed verbatim as preset",
    quality: "crf = --crf",
    extra: "max_b_frames 3; libx265 log-level=error",
  },
  {
    backend: "NVENC",
    speed: "ultrafast→p1 … slow→p6, slower→p7",
    quality: "rc=vbr, cq=--crf",
    extra: "tune=hq, spatial_aq, temporal_aq, multipass=qres",
  },
  {
    backend: "QSV",
    speed: "ultrafast/superfast→veryfast, placebo→veryslow",
    quality: "global_quality = --crf (ICQ)",
    extra: "max_b_frames 0",
  },
  {
    backend: "AMF",
    speed: "ultrafast→speed, medium→balanced, slow→quality",
    quality: "rc=cqp, qp_i/qp_p/qp_b = --crf",
    extra: "max_b_frames 0",
  },
];

/* ------------------------------------------------------------------ */
/* CLI                                                                 */
/* ------------------------------------------------------------------ */

export type CliLogKind = "info" | "warning" | "error" | "success" | "debug";

export type CliLogLine = {
  kind: CliLogKind;
  text: string;
};

export type CliExample = {
  id: string;
  tab: string;
  title: string;
  description: string;
  command: string;
  encoder: string;
  logs: CliLogLine[];
  footnote: string;
};

export const cliExamples: CliExample[] = [
  {
    id: "default-4k",
    tab: "Default 4K",
    title: "Default 4K H.264",
    description:
      "4K preset with automatic encoder selection, CRF 18, and the slow preset.",
    command: String.raw`.\video_upscaler.exe -i .\input.mp4 -o .\output_4k.mp4 --preset 4k`,
    encoder: "h264_qsv · nv12 · CRF 18 · slow",
    logs: [
      { kind: "info", text: String.raw`Input:  .\input.mp4` },
      { kind: "info", text: String.raw`Output: .\output_4k.mp4` },
      { kind: "info", text: "Resolution: 3840x2160 (scale 6.000, upscaling)" },
      {
        kind: "info",
        text: "Encoder: Intel Quick Sync (h264_qsv), nv12, CRF 18, preset slow",
      },
      { kind: "info", text: "Audio: stream #1 aac -> stream copy" },
      {
        kind: "info",
        text: "Progress: 100.0% | 3025/3025 | 41.9 fps | elapsed 1:12",
      },
      {
        kind: "success",
        text: "Finished: 3025 frames, 121.057s, 176,645,249 bytes",
      },
    ],
    footnote:
      "Auto mode tries NVENC, QSV, and AMF before CPU. The first encoder that passes the probe is used.",
  },
  {
    id: "fast-4k",
    tab: "--fast",
    title: "4K with the --fast shortcut",
    description:
      "--fast applies CRF 20 and preset veryfast only when those options were not supplied explicitly.",
    command: String.raw`.\video_upscaler.exe -i .\input.mp4 -o .\output_4k_fast.mp4 --preset 4k --fast`,
    encoder: "h264_qsv · nv12 · CRF 20 · veryfast",
    logs: [
      { kind: "info", text: String.raw`Input:  .\input.mp4` },
      { kind: "info", text: String.raw`Output: .\output_4k_fast.mp4` },
      { kind: "info", text: "Resolution: 3840x2160 (scale 6.000, upscaling)" },
      {
        kind: "info",
        text: "Encoder: Intel Quick Sync (h264_qsv), nv12, CRF 20, preset veryfast",
      },
      { kind: "info", text: "Audio: stream #1 aac -> stream copy" },
      {
        kind: "info",
        text: "Progress: 100.0% | 3025/3025 | 41.9 fps | elapsed 1:12",
      },
      {
        kind: "success",
        text: "Finished: 3025 frames, 121.057s, 142,952,634 bytes",
      },
    ],
    footnote:
      "--fast sets CRF 20 and veryfast only when --speed and --crf were not supplied. In testing this produced a ~19% smaller output than the CRF 18 / slow default.",
  },
  {
    id: "override",
    tab: "--dry-run override",
    title: "Explicit flags override --fast",
    description:
      "A dry run validates the encoder and plan without creating a muxer or writing output.",
    command: String.raw`.\video_upscaler.exe -i .\input.mp4 -o .\output_override.mp4 --preset 4k --fast --speed slow --crf 18 --encoder cpu --dry-run`,
    encoder: "libx264 (CPU) · yuv420p · CRF 18 · slow",
    logs: [
      { kind: "info", text: "Resolution: 3840x2160 (scale 6.000, upscaling)" },
      {
        kind: "info",
        text: "Encoder: libx264 (CPU), yuv420p, CRF 18, preset slow",
      },
      { kind: "info", text: "Audio: stream #1 aac -> stream copy" },
      {
        kind: "success",
        text: "Dry run: encoder and plan validated; no output was written.",
      },
    ],
    footnote:
      "Explicit --speed, --crf, and --encoder values win over --fast. Dry-run skips creating a muxer and also skips the output-exists check.",
  },
  {
    id: "hevc-4k",
    tab: "HEVC (QSV)",
    title: "4K HEVC on Intel QSV",
    description:
      "HEVC encoding through the QSV backend on the same hardware-first candidate chain.",
    command: String.raw`.\video_upscaler.exe -i .\input.mp4 -o .\output_hevc_4k.mp4 --preset 4k --codec hevc --fast`,
    encoder: "hevc_qsv · nv12 · CRF 20 · veryfast",
    logs: [
      { kind: "info", text: "Resolution: 3840x2160 (scale 6.000, upscaling)" },
      {
        kind: "info",
        text: "Encoder: Intel Quick Sync (hevc_qsv), nv12, CRF 20, preset veryfast",
      },
      { kind: "info", text: "Audio: stream #1 aac -> stream copy" },
      { kind: "info", text: "Progress: 100.0% | 100/100 | 23.4 fps | elapsed 0:04" },
      { kind: "success", text: "Finished: 100 frames, 4.058s, 2,845,681 bytes" },
    ],
    footnote:
      "Output is HEVC Main, 3840×2160, yuv420p. QSV availability depends on the GPU, driver, and bundled FFmpeg build.",
  },
  {
    id: "audio-subs",
    tab: "Audio + subtitles",
    title: "PCM 5.1 → AAC with subtitle copy",
    description:
      "PCM 5.1 is transcoded to AAC 48 kHz 5.1, and the SubRip subtitle stream is copied into Matroska.",
    command: String.raw`.\video_upscaler.exe -i .\input_51.mkv -o .\output_720p.mkv --preset 720p --audio-bitrate 384k --fast`,
    encoder: "h264_qsv · nv12 · CRF 20 · veryfast",
    logs: [
      { kind: "info", text: "Resolution: 1280x720 (scale 2.000, upscaling)" },
      {
        kind: "info",
        text: "Encoder: Intel Quick Sync (h264_qsv), nv12, CRF 20, preset veryfast",
      },
      {
        kind: "info",
        text: "Audio: stream #1 pcm_s16le -> AAC 48 kHz, 5.1, 384 kb/s",
      },
      { kind: "info", text: "Subtitles: stream #2 subrip -> stream copy" },
      { kind: "info", text: "Progress: 100.0% | 75/75 | 24.3 fps | elapsed 0:03" },
      { kind: "success", text: "Finished: 75 frames, 3.008s, 1,572,560 bytes" },
    ],
    footnote:
      "Audio is stream-copied when the target container accepts the codec, otherwise transcoded to AAC. Unsupported subtitle streams (for example SubRip in MP4) are skipped with a warning; pass --no-subs to silence it.",
  },
];

export type CliFlagGroup =
  | "Core"
  | "Resolution"
  | "Encoding"
  | "Audio & subtitles"
  | "Output & logging";

export type CliFlag = {
  flag: string;
  argument: string;
  defaultValue: string;
  description: string;
  group: CliFlagGroup;
};

export const cliFlags: CliFlag[] = [
  {
    flag: "--input",
    argument: "-i <file>",
    defaultValue: "—",
    description:
      "Input file, or the first positional argument. Must exist and be a regular file.",
    group: "Core",
  },
  {
    flag: "--output",
    argument: "-o <file>",
    defaultValue: "—",
    description:
      "Output file, or a positional argument. Requires an extension and must differ from the input path.",
    group: "Core",
  },
  {
    flag: "--preset",
    argument: "-p <name>",
    defaultValue: "—",
    description:
      "720p, 1080p, 2k, 4k, 8k plus aliases (hd, fhd, qhd, uhd, 2160p, 4320p…). Cannot combine with --width or --height.",
    group: "Resolution",
  },
  {
    flag: "--width",
    argument: "<px>",
    defaultValue: "—",
    description:
      "Custom width, 2–16384. Height is derived unless --height is also supplied.",
    group: "Resolution",
  },
  {
    flag: "--height",
    argument: "<px>",
    defaultValue: "—",
    description:
      "Custom height, 2–16384. Width is derived unless --width is also supplied.",
    group: "Resolution",
  },
  {
    flag: "--keep-aspect",
    argument: "flag",
    defaultValue: "off",
    description:
      "With both custom dimensions, fit inside the box instead of forcing exact dimensions. Mutually exclusive with --stretch.",
    group: "Resolution",
  },
  {
    flag: "--stretch",
    argument: "flag",
    defaultValue: "off",
    description:
      "Force exact target dimensions. Requires a preset or both custom dimensions. Mutually exclusive with --keep-aspect.",
    group: "Resolution",
  },
  {
    flag: "--codec",
    argument: "-c <h264|hevc>",
    defaultValue: "h264",
    description:
      "Output codec. Aliases: avc/x264 for H.264, h265/x265 for HEVC. Case-insensitive.",
    group: "Encoding",
  },
  {
    flag: "--encoder",
    argument: "-e <mode>",
    defaultValue: "auto",
    description:
      "auto (gpu), cpu (software/x264/x265), nvenc (nvidia), qsv (intel/quicksync), amf (amd).",
    group: "Encoding",
  },
  {
    flag: "--crf",
    argument: "<0–51>",
    defaultValue: "18",
    description:
      "Quality target; lower is higher quality. Mapped per backend to crf, cq, global_quality, or CQP — not a cross-backend guarantee.",
    group: "Encoding",
  },
  {
    flag: "--speed",
    argument: "<preset>",
    defaultValue: "slow",
    description:
      "ultrafast, superfast, veryfast, faster, fast, medium, slow, slower, veryslow, placebo. Mapped per backend.",
    group: "Encoding",
  },
  {
    flag: "--fast",
    argument: "flag",
    defaultValue: "off",
    description:
      "Sets speed veryfast and CRF 20 only when --speed/--crf were not supplied. Explicit flags always win. Takes no value.",
    group: "Encoding",
  },
  {
    flag: "--threads",
    argument: "<n>",
    defaultValue: "0",
    description:
      "CPU encoder thread count, 0–256 (0 = auto). Hardware encoders always use 0.",
    group: "Encoding",
  },
  {
    flag: "--audio-mode",
    argument: "<auto|copy|aac>",
    defaultValue: "auto",
    description:
      "auto copies when the container accepts the codec, otherwise AAC fallback. copy/remux forces copy; aac/transcode forces AAC.",
    group: "Audio & subtitles",
  },
  {
    flag: "--audio-bitrate",
    argument: "<bits/s>",
    defaultValue: "192000",
    description:
      "AAC fallback bitrate, 8000–1024000. Accepts k and m suffixes, e.g. 192k, 384k, 1m.",
    group: "Audio & subtitles",
  },
  {
    flag: "--no-audio",
    argument: "flag",
    defaultValue: "audio on",
    description: "Drop all audio streams.",
    group: "Audio & subtitles",
  },
  {
    flag: "--no-subs",
    argument: "flag",
    defaultValue: "subtitles on",
    description: "Drop all subtitle streams and suppress subtitle-skip warnings.",
    group: "Audio & subtitles",
  },
  {
    flag: "--overwrite",
    argument: "-y",
    defaultValue: "off",
    description:
      "Replace an existing output file. A directory at the output path is always rejected.",
    group: "Output & logging",
  },
  {
    flag: "--no-faststart",
    argument: "flag",
    defaultValue: "faststart on",
    description: "Disable +faststart for MOV/MP4-family outputs.",
    group: "Output & logging",
  },
  {
    flag: "--dry-run",
    argument: "flag",
    defaultValue: "off",
    description:
      "Open input, plan resolution/audio/subtitles, probe an encoder, print the plan, and return without writing output.",
    group: "Output & logging",
  },
  {
    flag: "--verbose",
    argument: "-v",
    defaultValue: "off",
    description:
      "Enable debug logs and FFmpeg AV_LOG_INFO. Mutually exclusive with --quiet.",
    group: "Output & logging",
  },
  {
    flag: "--quiet",
    argument: "-q",
    defaultValue: "off",
    description:
      "Suppress info messages and progress; set FFmpeg AV_LOG_QUIET. Mutually exclusive with --verbose.",
    group: "Output & logging",
  },
];

/* ------------------------------------------------------------------ */
/* Benchmarks                                                          */
/* ------------------------------------------------------------------ */

export const executionEnvironment = [
  { label: "Target OS", value: "Windows x64 portable" },
  {
    label: "Encoder priority",
    value: "NVENC → Intel QSV → AMD AMF → CPU (libx264 / libx265)",
  },
  { label: "Scaling pipeline", value: "CPU decode + libswscale Lanczos" },
  {
    label: "Output safety",
    value: "Same-directory temp file + atomic replace",
  },
] as const;

export type BarTone = "primary" | "secondary" | "muted";

export type OutputSizeRow = {
  id: string;
  label: string;
  config: string;
  bytes: number;
  valueLabel: string;
  sublabel: string;
  tone: BarTone;
};

export const qsvOutputBenchmark = {
  title: "2-minute QSV output size",
  caption: "Measured 2-minute clip · 3840×2160 · h264_qsv · exact bytes",
  rows: [
    {
      id: "default",
      label: "Default",
      config: "CRF 18 · slow",
      bytes: 176_645_249,
      valueLabel: "176,645,249 bytes",
      sublabel: "168.5 MiB",
      tone: "primary",
    },
    {
      id: "fast",
      label: "--fast",
      config: "CRF 20 · veryfast",
      bytes: 142_952_634,
      valueLabel: "142,952,634 bytes",
      sublabel: "136.3 MiB",
      tone: "secondary",
    },
  ] satisfies OutputSizeRow[],
  note: "--fast reduced output size by 19.07% on the same clip.",
} as const;

export type TimeRow = {
  id: string;
  label: string;
  encoder: string;
  seconds: number;
  valueLabel: string;
  ratio?: string;
  tone: BarTone;
};

export const qsvCpuTimeBenchmark = {
  title: "30-second QSV vs CPU time",
  caption: "Measured 30-second clip · 3840×2160 · H.264 · wall-clock run time",
  rows: [
    {
      id: "qsv-default",
      label: "QSV default",
      encoder: "h264_qsv · CRF 18 · slow",
      seconds: 18.69,
      valueLabel: "18.69s",
      tone: "primary",
    },
    {
      id: "cpu-default",
      label: "CPU default",
      encoder: "libx264 · CRF 18 · slow",
      seconds: 130.28,
      valueLabel: "130.28s",
      ratio: "6.97× vs QSV",
      tone: "muted",
    },
    {
      id: "qsv-fast",
      label: "QSV --fast",
      encoder: "h264_qsv · CRF 20 · veryfast",
      seconds: 16.9,
      valueLabel: "16.90s",
      tone: "primary",
    },
    {
      id: "cpu-fast",
      label: "CPU --fast",
      encoder: "libx264 · CRF 20 · veryfast",
      seconds: 39.85,
      valueLabel: "39.85s",
      ratio: "2.36× vs QSV",
      tone: "muted",
    },
  ] satisfies TimeRow[],
  note: "QSV ran 6.97× faster than CPU with default settings and 2.36× faster with --fast.",
} as const;

export const benchmarkScope = {
  measured: {
    label: "Measured clip",
    body: "The charts use direct runs on two measured source clips: a 2-minute 360p → 4K clip for QSV output size, and a separate 30-second 360p → 4K clip for QSV vs CPU wall-clock time.",
    disclosure:
      "--fast reliably reduces output size (~19%) and sets CRF 20 / veryfast. Wall-clock benefit is not guaranteed and depends on hardware and thermals.",
  },
  estimate: {
    label: "Full-movie linear estimate (not measured)",
    body: "Linear scaling of the 2-minute clip to a 7,844.7 s feature source; this is an estimate, not a measured full-movie run.",
    rows: [
      {
        label: "Output size",
        defaultValue: "~11.45 GB",
        fastValue: "~9.26 GB",
      },
      {
        label: "Run time",
        defaultValue: "~1h19m–1h20m",
        fastValue: "~59–95 min",
      },
    ],
    note: "Bitrate and wall-clock can vary over a feature-length encode; no fixed time saving is claimed for --fast.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Verification                                                        */
/* ------------------------------------------------------------------ */

export type ChecklistItem = {
  id: number;
  title: string;
  method: string;
  result: string;
  evidence: Evidence;
};

export const verificationChecklist: ChecklistItem[] = [
  {
    id: 1,
    title: "Version and linked libraries",
    method: "video_upscaler.exe --version",
    result:
      "1.1.0 · FFmpeg n8.1.4-24-ge1b5b997de-20261214 · GCC 16.2.0",
    evidence: "Measured",
  },
  {
    id: 2,
    title: "Help/version short-circuit",
    method: "Source inspection",
    result:
      "Returns before defaulting, positionals, and validation; help wins if both are present.",
    evidence: "Code",
  },
  {
    id: 3,
    title: "--fast auto plan",
    method: "--preset 4k --fast --dry-run",
    result: "QSV · nv12 · CRF 20 · veryfast; no output written.",
    evidence: "Measured",
  },
  {
    id: 4,
    title: "Explicit flags override --fast",
    method: "--speed slow --crf 18 --encoder cpu --dry-run",
    result: "libx264 (CPU) · CRF 18 · slow; no output written.",
    evidence: "Measured",
  },
  {
    id: 5,
    title: "Boolean inline value rejected",
    method: "--fast=1",
    result: "Exit 2 · Option --fast does not take a value.",
    evidence: "Measured",
  },
  {
    id: 6,
    title: "QSV H.264 4K conversion",
    method: "Default and --fast plans",
    result: "Succeeded at 3840×2160; output stream verified.",
    evidence: "Measured",
  },
  {
    id: 7,
    title: "QSV HEVC 4K conversion",
    method: "--codec hevc --fast",
    result: "hevc_qsv · HEVC Main · 3840×2160 · yuv420p.",
    evidence: "Measured",
  },
  {
    id: 8,
    title: "CPU fallback when NVENC is unavailable",
    method: "Explicit --encoder nvenc",
    result: "NVENC probe failed; libx264 fallback succeeded.",
    evidence: "Measured",
  },
  {
    id: 9,
    title: "8K automatic fallback",
    method: "--preset 8k --fast",
    result:
      "QSV 8K probe failed; CPU libx264 fallback completed at 7680×4320.",
    evidence: "Measured",
  },
  {
    id: 10,
    title: "Audio copy, transcode, and resampling",
    method: "PCM 5.1 and 192 kHz PCM sources",
    result:
      "PCM 5.1 → AAC 48 kHz 5.1 384 kb/s; 192 kHz → AAC 96 kHz; 44.1 kHz stereo copied.",
    evidence: "Measured",
  },
  {
    id: 11,
    title: "Audio copy query edge cases",
    method: "Vorbis MKV → MP4 copy; AAC → AVI copy/auto",
    result:
      "Both exited 0; non-zero container query results are treated as supported.",
    evidence: "Measured",
  },
  {
    id: 12,
    title: "Subtitle copy and skip",
    method: "SubRip MKV → MKV vs MP4",
    result: "Copied into MKV; skipped with a warning for MP4.",
    evidence: "Measured",
  },
  {
    id: 13,
    title: "Unicode input and output paths",
    method: "tést_日本語.mp4 → résultat_日本語.mp4",
    result: "Succeeded; both names logged correctly.",
    evidence: "Measured",
  },
  {
    id: 14,
    title: "Overwrite behavior",
    method: "Existing output with and without -y",
    result: "Rejected without -y; replaced with -y.",
    evidence: "Measured",
  },
  {
    id: 15,
    title: "Dry-run writes nothing",
    method: "--dry-run",
    result:
      "No muxer created, no output written; encoder probed and plan logged.",
    evidence: "Code + Measured",
  },
  {
    id: 16,
    title: "Ctrl+C cleanup",
    method: "Interrupt during conversion",
    result: "Exit 130; no temporary output files left behind.",
    evidence: "Measured",
  },
  {
    id: 17,
    title: "Standalone archive extraction",
    method: "Extract .7z to a clean directory",
    result: "--version reports 1.1.0; a 4K --fast conversion succeeds.",
    evidence: "Measured",
  },
  {
    id: 18,
    title: "No subprocess or shell calls",
    method: "Source scan for process-launch APIs",
    result:
      "No matches; only std::system_category() at src/muxer.cpp:440.",
    evidence: "Code + Measured",
  },
  {
    id: 19,
    title: "PE imports",
    method: "objdump -p video_upscaler.exe",
    result:
      "5 FFmpeg DLLs + KERNEL32, msvcrt, SHELL32; no avdevice or avfilter import.",
    evidence: "Measured",
  },
  {
    id: 20,
    title: "Automated test suite / CI",
    method: "Repository inventory",
    result: "None present — documented gap.",
    evidence: "Gap",
  },
];

export type CommandSnippet = {
  id: string;
  label: string;
  code: string;
  expected?: string;
  wide?: boolean;
};

export const verificationCommands: CommandSnippet[] = [
  {
    id: "override",
    label: "Prove explicit flags override --fast",
    code: String.raw`.\video_upscaler.exe -i .\input.mp4 -o .\output_override.mp4 --preset 4k --fast --speed slow --crf 18 --encoder cpu --dry-run`,
    expected:
      "Encoder: libx264 (CPU), yuv420p, CRF 18, preset slow. No output is written.",
  },
  {
    id: "fast-error",
    label: "Boolean inline value must fail",
    code: String.raw`.\video_upscaler.exe --fast=1
"exit=$LASTEXITCODE"`,
    expected:
      "error: Option --fast does not take a value. · Run 'video_upscaler.exe --help' for usage. · exit=2",
  },
  {
    id: "subprocess",
    label: "No-subprocess source scan",
    code: String.raw`Get-ChildItem .\src, .\include -Recurse -File | Select-String -Pattern 'popen|CreateProcess|ShellExecute|WinExec|QProcess|std::system\s*\(|(?<![A-Za-z_])system\s*\(|(?<![A-Za-z_])exec[lv][pe]?\s*\(|(?<![A-Za-z_])spawn[lv][pe]?\s*\('
Get-ChildItem .\src, .\include -Recurse -File | Select-String -Pattern 'system_category'`,
    expected:
      "First command returns no matches. Second returns only src\\muxer.cpp:440: std::system_category());",
    wide: true,
  },
];

export const artifactFacts = {
  exe: {
    name: "video_upscaler.exe",
    bytes: 3_402_453,
    hash: "09829977C6E2C9A34A35B542052D549551337F6F94748D020A56F6AFD1D5D948",
    format: "PE32+ x86-64 · machine 0x8664",
  },
  archive: {
    name: "video_upscaler_win64.7z",
    bytes: 45_050_126,
    hash: "DDEDCE16C01E6650638CA30706CF84DA2583D7AE7CBF900E0B2BB95D2431DA3E",
    format: "8 files · 205,085,397 bytes uncompressed",
  },
  imports: [
    "avcodec-62.dll",
    "avformat-62.dll",
    "avutil-60.dll",
    "swresample-6.dll",
    "swscale-9.dll",
    "KERNEL32.dll",
    "msvcrt.dll",
    "SHELL32.dll",
  ],
  versionBlock: `video_upscaler 1.1.0
FFmpeg: n8.1.4-24-ge1b5b997de-20261214
libavformat: 62.12.104
libavcodec: 62.28.104
libavutil: 60.26.104
libswscale: 9.5.104
libswresample: 6.3.104
Compiler: GCC 16.2.0`,
};

export const versionSnippet = `video_upscaler 1.1.0
FFmpeg: n8.1.4-24-ge1b5b997de-20261214
libavformat: 62.12.104
Compiler: GCC 16.2.0`;

export const archiveEntries = [
  { file: "video_upscaler.exe", bytes: 3_402_453, imported: true },
  { file: "avcodec-62.dll", bytes: 121_854_464, imported: true },
  { file: "avdevice-62.dll", bytes: 4_950_016, imported: false },
  { file: "avfilter-11.dll", bytes: 37_935_616, imported: false },
  { file: "avformat-62.dll", bytes: 20_194_304, imported: true },
  { file: "avutil-60.dll", bytes: 3_026_944, imported: true },
  { file: "swresample-6.dll", bytes: 749_568, imported: true },
  { file: "swscale-9.dll", bytes: 12_972_032, imported: true },
];

/* ------------------------------------------------------------------ */
/* Limitations                                                         */
/* ------------------------------------------------------------------ */

export type Limitation = {
  title: string;
  body: string;
};

export const limitations: Limitation[] = [
  {
    title: "CPU decode and CPU scaling",
    body: "Video is decoded on the CPU and scaled with libswscale. Only the encoder can be hardware-accelerated; there is no GPU decode, GPU scaling, or zero-copy path.",
  },
  {
    title: "No deinterlacing, frame-rate conversion, or filters",
    body: "Interlaced sources get a warning and are encoded as progressive. Frame rate is preserved. There is no crop, rotate, denoise, sharpen, colour grading, or burn-in.",
  },
  {
    title: "HDR and ICC side data not preserved",
    body: "Re-encoding does not copy display matrix, mastering display metadata, content light level, ambient viewing environment, or ICC profile. Colour range, space, primaries, and transfer fields are propagated.",
  },
  {
    title: "AAC-only transcode fallback",
    body: "Audio transcoding only targets AAC. --audio-bitrate applies only to AAC transcoding; stream-copied audio keeps its source bitrate. Sources above 8 channels may fall back to stereo.",
  },
  {
    title: "Subtitle stream-copy only",
    body: "Unsupported subtitle streams are skipped with a warning. There is no SubRip → mov_text conversion and no subtitle burn-in.",
  },
  {
    title: "Temp disk space requirement",
    body: "Output is written to a same-directory temporary file and then replaced atomically. The destination volume needs space for the full output while the previous file still exists.",
  },
  {
    title: "No GUI, installer, CI, or automated tests",
    body: "The tool is CLI-only and verification is manual. There is no test suite, CI workflow, installer, config file, or PSNR/SSIM/VMAF quality metric.",
  },
  {
    title: "FFmpeg GPLv3 license attribution",
    body: "The bundled FFmpeg build is GPLv3-enabled and includes LICENSE.txt, but the release archive does not ship it. The LICENSE.txt and attribution should be included in the repository release before redistribution. This is not legal advice.",
  },
];

/* ------------------------------------------------------------------ */
/* Download                                                            */
/* ------------------------------------------------------------------ */

export const getFileHashCommands = String.raw`Get-FileHash .\video_upscaler_win64.7z -Algorithm SHA256
# after extracting video_upscaler_win64.7z:
Get-FileHash .\video_upscaler_win64\video_upscaler.exe -Algorithm SHA256`;

export const extractRunCommands = String.raw`7z x video_upscaler_win64.7z -o"video_upscaler_win64"
cd video_upscaler_win64
.\video_upscaler.exe --version
.\video_upscaler.exe -i .\input.mp4 -o .\output_4k.mp4 --preset 4k --fast`;

export const systemRequirements = [
  { label: "Operating system", value: "Windows 10 or Windows 11, x64" },
  { label: "Runtime", value: "None — portable executable with bundled FFmpeg DLLs" },
  { label: "Extracted size", value: "205.1 MB (205,085,397 bytes across 8 files)" },
  {
    label: "Disk space",
    value:
      "~35 GB free recommended for a full 2-hour 4K upscale (temporary output + final file)",
  },
  {
    label: "Hardware encoders",
    value:
      "Optional; NVENC, QSV, and AMF are probed at runtime, CPU always available",
  },
];

export const faq = [
  {
    question: "Why re-encode instead of remuxing?",
    answer:
      "Changing resolution requires decoding every frame, scaling it, and encoding a new video stream. Stream copy cannot change dimensions. The tool does stream-copy audio and subtitles whenever the output container accepts them.",
  },
  {
    question: "Why does --fast use CRF 20?",
    answer:
      "--fast sets preset veryfast and CRF 20 only when --speed and --crf were not supplied. Explicit --speed, --crf, and --encoder values always win. It trades some compression efficiency for speed, and the output size difference depends on the source.",
  },
  {
    question: "Does it call ffmpeg.exe or ffprobe.exe?",
    answer:
      "No. All media work uses linked FFmpeg C libraries. The source-wide process-launch scan found only std::system_category() at src/muxer.cpp:440, which formats a Windows error code and launches nothing.",
  },
  {
    question: "What happens when a hardware encoder is unavailable?",
    answer:
      "Candidates are probed in order: NVENC → QSV → AMF → CPU. A candidate is skipped if it is absent, lacks a supported pixel format, fails the black-frame probe, or fails to open. CPU is last, so a missing or unusable hardware encoder does not fail the run.",
  },
];
