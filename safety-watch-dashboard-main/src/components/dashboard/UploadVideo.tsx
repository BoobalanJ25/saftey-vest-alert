import { useRef, useState } from 'react';
import { Upload, Loader2, CheckCircle, Video, Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { uploadVideo, getOutputVideoUrl } from '@/lib/api';
import { cn } from '@/lib/utils';

export const UploadVideo = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setError(null);
    setDone(false);
    setUploading(true);
    try {
      await uploadVideo(f);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <Card className="border-2 border-dashed border-muted-foreground/25 bg-muted/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Video className="h-4 w-4" />
          Upload CCTV Video
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <input
          ref={inputRef}
          type="file"
          accept=".mp4,.avi,.mov,.mkv,.webm"
          className="hidden"
          onChange={handleFile}
          disabled={uploading}
        />
        <Button
          variant="outline"
          className="w-full"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Processing…
            </>
          ) : done ? (
            <>
              <CheckCircle className="h-4 w-4 mr-2 text-success" />
              Processing started
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Choose video
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground">
          .mp4, .avi, .mov, .mkv, .webm — processing runs in the background.
        </p>
        <a
          href={getOutputVideoUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
        >
          <Film className="h-3 w-3" />
          View annotated video
        </a>
        {error && (
          <p className={cn("text-xs text-destructive")}>{error}</p>
        )}
      </CardContent>
    </Card>
  );
};
