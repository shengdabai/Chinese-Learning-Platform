import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, ExternalLink, Sparkles, VolumeX } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { type SampleLesson } from '@/data/sampleLessons';

export interface SampleLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: SampleLesson;
  courseTitle: string;
}

export const SampleLessonModal: React.FC<SampleLessonModalProps> = ({
  isOpen,
  onClose,
  lesson,
  courseTitle,
}) => {
  const [showPinyin, setShowPinyin] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);
  const [cardRevealed, setCardRevealed] = useState(false);

  const handleClose = () => {
    setCardRevealed(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={`免费试听 · ${lesson.title}`}
      size="xl"
    >
      <div className="space-y-6">
        {/* Header Metadata */}
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-teal-600 text-white px-2.5 py-1 rounded-full">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.levelLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-teal-800">
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              静音可用 · 离线文字精讲卡（约 {lesson.durationMinutes} 分钟）
            </span>
          </div>
          <p className="text-sm font-medium text-gray-900">{courseTitle}</p>
          <p className="text-sm text-gray-600 mt-1">适用场景：{lesson.scenario}</p>
        </div>

        {/* Display Controls */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="试听显示切换">
          <Button
            type="button"
            variant={showPinyin ? 'secondary' : 'outline'}
            size="sm"
            aria-pressed={showPinyin}
            onClick={() => setShowPinyin((prev) => !prev)}
          >
            {showPinyin ? <Eye className="h-4 w-4 mr-1.5" aria-hidden="true" /> : <EyeOff className="h-4 w-4 mr-1.5" aria-hidden="true" />}
            {showPinyin ? '隐藏拼音' : '显示拼音'}
          </Button>
          <Button
            type="button"
            variant={showEnglish ? 'secondary' : 'outline'}
            size="sm"
            aria-pressed={showEnglish}
            onClick={() => setShowEnglish((prev) => !prev)}
          >
            {showEnglish ? <Eye className="h-4 w-4 mr-1.5" aria-hidden="true" /> : <EyeOff className="h-4 w-4 mr-1.5" aria-hidden="true" />}
            {showEnglish ? '隐藏英文释义' : '显示英文释义'}
          </Button>
        </div>

        {/* Real Dialogue */}
        <section aria-label="情景对话">
          <h3 className="text-base font-bold text-gray-900 mb-3">1. 核心情景对话</h3>
          <ol className="space-y-3">
            {lesson.dialogue.map((turn, idx) => (
              <li key={idx} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    {turn.speaker}
                  </span>
                  <span className="text-xs text-gray-500">第 {idx + 1} 句</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 leading-relaxed">
                  {turn.hanzi}
                </p>
                {showPinyin && (
                  <p className="text-sm text-teal-700 font-medium mt-1">{turn.pinyin}</p>
                )}
                {showEnglish && (
                  <p className="text-sm text-gray-600 mt-1">{turn.english}</p>
                )}
                <p className="text-xs text-gray-600 bg-white border border-gray-200 rounded px-2.5 py-1.5 mt-2">
                  要点：{turn.note}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Tone Breakdown */}
        <section aria-label="声调拆解">
          <h3 className="text-base font-bold text-gray-900 mb-3">2. 关键词声调拆解</h3>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">词汇</th>
                  <th className="py-2.5 px-3 font-semibold">拼音</th>
                  <th className="py-2.5 px-3 font-semibold">声调组合</th>
                  <th className="py-2.5 px-3 font-semibold">调值</th>
                  <th className="py-2.5 px-3 font-semibold">发音提示</th>
                </tr>
              </thead>
              <tbody>
                {lesson.toneBreakdown.map((item) => (
                  <tr key={item.word} className="border-t border-gray-200">
                    <td className="py-2.5 px-3 font-bold text-gray-900">{item.word}</td>
                    <td className="py-2.5 px-3 text-teal-700 font-medium">{item.pinyin}</td>
                    <td className="py-2.5 px-3 text-gray-700">{item.tones}</td>
                    <td className="py-2.5 px-3 text-gray-600 font-mono text-xs">{item.contour}</td>
                    <td className="py-2.5 px-3 text-gray-600">{item.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Audio-Free Study Card */}
        <section aria-label="静音自测学习卡">
          <h3 className="text-base font-bold text-gray-900 mb-3">3. 静音自测学习卡（无需音频）</h3>
          <div className="rounded-xl border-2 border-teal-200 bg-gradient-to-br from-white to-teal-50 p-5">
            <p className="text-sm font-semibold text-gray-900 mb-3">
              {lesson.studyCard.prompt}
            </p>
            {cardRevealed ? (
              <div className="space-y-2 bg-white rounded-lg border border-teal-100 p-4">
                <p className="text-xl font-bold text-gray-900">{lesson.studyCard.hanzi}</p>
                <p className="text-sm font-medium text-teal-700">{lesson.studyCard.pinyin}</p>
                <p className="text-sm text-gray-700">{lesson.studyCard.meaning}</p>
                <p className="text-xs text-gray-600 pt-2 border-t border-gray-100">
                  使用提示：{lesson.studyCard.usage}
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-600 italic">
                先在心里组织一句中文表达，再点击下方按钮核对参考答案与拼音。
              </p>
            )}
            <div className="mt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-expanded={cardRevealed}
                onClick={() => setCardRevealed((prev) => !prev)}
              >
                <Sparkles className="h-4 w-4 mr-1.5" aria-hidden="true" />
                {cardRevealed ? '收起参考答案' : '翻转查看参考答案'}
              </Button>
            </div>
          </div>
        </section>

        {/* Conversion CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-sm font-semibold text-gray-900">想进一步演练真实商务与日常场景？</p>
            <p className="text-xs text-gray-600">
              前往 zturnsgo.com 了解 $119 商务中文实战教练与完整 HSK 数字课程包。
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button type="button" variant="outline" size="sm" onClick={handleClose}>
              关闭试听
            </Button>
            <a
              href="https://zturnsgo.com/pricing?utm_source=chinese-learning&utm_medium=sample-preview"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-sm font-medium transition-colors"
            >
              前往 zturnsgo.com
              <ExternalLink className="h-4 w-4 ml-1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
};
