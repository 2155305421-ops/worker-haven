import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: '法律援助 - 中国打工人的港湾',
  description: '劳动法科普、维权指南、证据收集与仲裁流程详解',
};

const lawTopics = [
  {
    id: 'salary',
    title: '欠薪问题',
    icon: '💰',
    evidence: [
      '劳动合同或录用通知',
      '工资条、银行流水',
      '考勤记录（打卡记录、排班表）',
      '工作证、工牌、工作邮件',
      '与公司的沟通记录（微信、邮件）',
    ],
    process: [
      '与用人单位协商，要求支付工资',
      '向劳动监察部门投诉（12333热线）',
      '申请劳动仲裁（当地劳动人事争议仲裁委员会）',
      '仲裁不服可向法院起诉',
    ],
    notes: [
      '欠薪维权时效为1年（从知道或应当知道权利被侵害之日起）',
      '保留所有证据原件，提交复印件',
      '可申请法律援助（符合条件者免费）',
    ],
  },
  {
    id: 'overtime',
    title: '加班问题',
    icon: '⏰',
    evidence: [
      '考勤记录、打卡记录',
      '加班审批单、工作安排通知',
      '工作邮件、聊天记录（证明工作时间）',
      '工资条（是否有加班费记录）',
    ],
    process: [
      '核算加班时间与应得加班费',
      '与用人单位协商支付',
      '协商不成申请劳动仲裁',
    ],
    notes: [
      '工作日加班：1.5倍工资',
      '休息日加班：2倍工资（或安排补休）',
      '法定节假日加班：3倍工资',
      '每日加班不超过3小时，每月不超过36小时',
    ],
  },
  {
    id: 'injury',
    title: '工伤认定',
    icon: '🏥',
    evidence: [
      '事故发生时的现场照片、视频',
      '医院诊断证明、病历、发票',
      '证人证言',
      '劳动关系证明（合同、工资条等）',
    ],
    process: [
      '事故发生后立即就医，保留所有医疗记录',
      '用人单位应在30日内申报工伤，未申报则劳动者可在1年内自行申报',
      '向当地人社局工伤认定部门提交申请',
      '认定为工伤后，进行劳动能力鉴定',
      '根据鉴定等级申请工伤待遇',
    ],
    notes: [
      '工伤认定申请时限：事故发生后1年内',
      '用人单位未缴纳工伤保险的，由用人单位承担全部费用',
      '工伤期间工资照发',
    ],
  },
  {
    id: 'social-security',
    title: '社保权益',
    icon: '🛡️',
    evidence: [
      '社保缴纳记录（可通过社保局查询）',
      '劳动合同',
      '工资条',
    ],
    process: [
      '发现未缴纳社保，先与单位协商补缴',
      '协商不成，向社保局投诉',
      '社保局责令补缴后仍不缴纳的，可申请强制执行',
    ],
    notes: [
      '用人单位必须为员工缴纳五险（养老、医疗、失业、工伤、生育）',
      '社保补缴一般可追溯2年',
      '离职时可要求单位出具社保缴纳证明',
    ],
  },
  {
    id: 'contract',
    title: '劳动合同',
    icon: '📄',
    evidence: [
      '劳动合同原件或复印件',
      '录用通知、offer letter',
      '工资条、考勤记录（证明劳动关系）',
    ],
    process: [
      '入职1个月内必须签订书面劳动合同',
      '超过1个月未签合同，用人单位需支付双倍工资',
      '连续工作满10年或连续签订2次固定期限合同后，可要求签订无固定期限合同',
    ],
    notes: [
      '劳动合同应一式两份，劳动者和用人单位各执一份',
      '试用期最长不超过6个月，且试用期工资不低于正式工资的80%',
      '合同到期前30天，用人单位应通知是否续签',
    ],
  },
  {
    id: 'arbitration',
    title: '仲裁流程',
    icon: '⚖️',
    evidence: [
      '劳动仲裁申请书',
      '身份证复印件',
      '用人单位工商登记信息',
      '证据清单及证据材料',
    ],
    process: [
      '准备仲裁申请书及证据材料',
      '向用人单位所在地或劳动合同履行地的劳动仲裁委员会提交申请',
      '仲裁委员会在5日内决定是否受理',
      '受理后45日内作出裁决（复杂案件可延长15日）',
      '对裁决不服，可在15日内向法院起诉',
    ],
    notes: [
      '劳动仲裁是免费的',
      '仲裁时效为1年（从知道或应当知道权利被侵害之日起）',
      '可委托律师或工会代理',
      '建议提前咨询当地法律援助中心',
    ],
  },
];

export default function LawPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            法律援助
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            劳动法科普与维权指南，帮助您了解自己的权益，掌握维权路径
          </p>
          <Link href="/templates">
            <Button size="lg">
              查看模板与工具 →
            </Button>
          </Link>
        </div>
      </section>

      {/* Law Topics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {lawTopics.map((topic) => (
            <Card key={topic.id} id={topic.id} className="scroll-mt-20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">{topic.icon}</span>
                  {topic.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Evidence */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-gray-900">
                    📋 您需要收集的证据
                  </h3>
                  <ul className="space-y-2">
                    {topic.evidence.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-gray-900">
                    🛤️ 一般维权路径
                  </h3>
                  <ol className="space-y-2">
                    {topic.process.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                          {idx + 1}
                        </span>
                        <span className="text-gray-700 pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Notes */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-gray-900">
                    ⚠️ 注意事项
                  </h3>
                  <ul className="space-y-2">
                    {topic.notes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">▸</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-50 border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            需要模板和工具？
          </h2>
          <p className="text-gray-600 mb-6">
            我们准备了证据清单、仲裁申请模板等实用工具
          </p>
          <Link href="/templates">
            <Button size="lg">
              前往模板下载
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
