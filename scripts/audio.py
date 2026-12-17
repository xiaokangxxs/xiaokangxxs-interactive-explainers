"""Optional asset regeneration: use FFmpeg with the libflite filter."""
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]
LINES = {
    'hotel': ('rms', 'Your meeting is in room fifteen.'),
    'station': ('slt', 'The train leaves from platform nine.'),
    'repeat': ('slt', 'Could you say that again, please?'),
    'hotel-answer': ('rms', 'Sure. Room fifteen.'),
    'station-answer': ('slt', 'Of course. Platform nine.'),
    'could-you': ('slt', 'Could you?'),
    'say-that': ('slt', 'Say that.'),
    'again-please': ('slt', 'Again, please.'),
}
for name, (voice, line) in LINES.items():
    target = ROOT / 'assets' / 'audio' / (name + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i',
                    f"flite=voice={voice}:text='{line}'", '-af',
                    'highpass=f=115,lowpass=f=6700,loudnorm=I=-19:TP=-2:LRA=7,apad=pad_dur=0.18',
                    '-ac', '1', '-ar', '24000', '-b:a', '48k', '-map_metadata', '-1', str(target)],
                    check=True)
    print(target.name, target.stat().st_size)
