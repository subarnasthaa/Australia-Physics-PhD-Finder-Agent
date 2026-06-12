'use client'

import { useState, useMemo } from 'react'
import { BookOpen, CheckCircle2, Globe, Phone, MapPin, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { scholarships as allScholarships, searchScholarships } from '@/lib/static-data'

export default function RTPGuideTab() {
  const [searchQuery, setSearchQuery] = useState('')
  const [checkedDocs, setCheckedDocs] = useState<string[]>([])

  const scholarships = useMemo(() => {
    return searchQuery ? searchScholarships(searchQuery) : allScholarships
  }, [searchQuery])

  const requiredDocuments = [
    { id: 'passport', label: 'Valid Passport' },
    { id: 'degree', label: 'MSc Degree Certificate & Transcripts (notarized + certified)' },
    { id: 'cv', label: 'CV/Resume (academic format)' },
    { id: 'research-proposal', label: 'Research Proposal (detailed, 3-5 pages)' },
    { id: 'references', label: '2 Reference Letters (academic)' },
    { id: 'language', label: 'IELTS/TOEFL Score (minimum 6.5)' },
    { id: 'rtp-form', label: 'University Application Form (online portal)' },
    { id: 'acceptance', label: 'Expression of Interest / Letter of Support from supervisor' },
    { id: 'photos', label: 'Passport Photos' },
    { id: 'health', label: 'Overseas Student Health Cover (OSHC) Proof' },
    { id: 'police', label: 'Police Clearance Certificate' },
    { id: 'financial', label: 'Proof of Financial Capacity (if not on scholarship)' },
  ]

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id])
  }

  const scholarshipCategories = scholarships.reduce<Record<string, typeof scholarships>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <Card className="border-0 bg-gradient-to-r from-amber-600 via-emerald-600 to-amber-700 text-white overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-1">🎓 RTP & Scholarship Guide</h2>
          <p className="text-amber-100 text-sm max-w-xl">
            Complete guide to Australian scholarships for Nepali Physics students.
            The RTP (Research Training Program) is the primary funding route — tuition offset + A$28,854/year stipend.
            Australia Awards covers EVERYTHING for Nepali students — tuition, living, travel, and OSHC!
          </p>
        </CardContent>
      </Card>

      {/* RTP Research Training Program Section */}
      <Card className="border-amber-200 dark:border-amber-800/50">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
              <BookOpen className="size-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">RTP (Research Training Program) 🌟</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                The MOST IMPORTANT scholarship for international PhD students in Australia! Funded by the Australian Government.
                Covers full tuition offset + A$28,854/year living allowance (tax-free). Most universities top up the stipend to A$32,000-35,000/year.
              </p>
              <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                <p>• <strong>Tuition Offset:</strong> Full tuition coverage (worth A$35,000-49,000/year!)</p>
                <p>• <strong>Living Allowance:</strong> A$28,854/year (tax-free, ~A$2,405/month)</p>
                <p>• <strong>Duration:</strong> Up to 4 years (PhD)</p>
                <p>• <strong>University Top-ups:</strong> Many Go8 universities top up to A$32,000-35,000/year</p>
                <p>• <strong>IELTS:</strong> Minimum 6.5 required (varies by university)</p>
                <p>• <strong>Apply through:</strong> Individual universities (main round Aug-Oct for Semester 1)</p>
                <p>• <strong>Semester starts:</strong> February (Semester 1) and July (Semester 2)</p>
              </div>
              <a href="https://www.education.gov.au/research-training-program" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm text-amber-600 hover:underline">
                RTP Official Information →
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Australia Awards Section */}
      <Card className="border-emerald-200 dark:border-emerald-800/50">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
              <BookOpen className="size-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Australia Awards Scholarship 🌟</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                The BEST option for Nepali students! Australia Awards provides full funding for students from developing countries including Nepal.
                Covers tuition, living, travel, OSHC — EVERYTHING! Apply through the Australian Embassy in Kathmandu.
              </p>
              <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                <p>• <strong>Tuition:</strong> Full tuition fees covered</p>
                <p>• <strong>Living Allowance:</strong> Contribution to living expenses (A$28,854+/year)</p>
                <p>• <strong>Travel:</strong> Return air travel from Nepal to Australia</p>
                <p>• <strong>OSHC:</strong> Overseas Student Health Cover for full duration</p>
                <p>• <strong>Establishment:</strong> One-time establishment allowance on arrival</p>
                <p>• <strong>Pre-departure:</strong> Pre-departure training in Nepal</p>
                <p>• <strong>Apply through:</strong> Australian Embassy Kathmandu (deadline typically April-May)</p>
              </div>
              <a href="https://www.dfat.gov.au/australia-awards" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-sm text-emerald-600 hover:underline">
                Australia Awards Official Website →
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CSIRO Postgraduate Scholarship Section */}
      <Card className="border-amber-200 dark:border-amber-800/50">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start gap-4">
            <div className="size-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
              <BookOpen className="size-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">CSIRO Postgraduate Scholarship</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                CSIRO (Australia&apos;s national science agency) offers generous postgraduate scholarships for PhD students working on CSIRO research projects.
                Students are co-enrolled at a partner university while conducting research at CSIRO facilities.
              </p>
              <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                <p>• <strong>Stipend:</strong> A$42,000/year (well above RTP base rate!)</p>
                <p>• <strong>Plus:</strong> Tuition covered through partner university RTP</p>
                <p>• <strong>Duration:</strong> Up to 4 years (PhD)</p>
                <p>• <strong>Apply:</strong> Through CSIRO career portal or specific project advertisements</p>
                <p>• <strong>Topics:</strong> Astronomy, quantum computing, materials science, computational physics</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Australian Embassy Nepal */}
      <Card className="border-gray-200 dark:border-gray-700">
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">🇦🇺 Australian Embassy & Office in Nepal</h3>
          <div className="grid sm:grid-cols-2 gap-3 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2">
              <MapPin className="size-4 text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Australian Embassy</p>
                <p>Tahachal, Kathmandu, Nepal</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="size-4 text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Phone</p>
                <p>+977-1-422-2280</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Globe className="size-4 text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Australia Awards Nepal</p>
                <a href="https://nepal.australiaawards.gov.au/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
                  nepal.australiaawards.gov.np
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="size-4 text-gray-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Visa Processing</p>
                <p>Student visa (Subclass 500), online application, 4-8 weeks</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Application Timeline */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">
            📅 Application Timeline for February (Semester 1) Intake
          </h3>
          <div className="space-y-3">
            {[
              { step: 1, month: 'Mar-May 2025', desc: 'Research programs, identify supervisors, start IELTS preparation', color: 'bg-amber-500' },
              { step: 2, month: 'Jun-Aug 2025', desc: 'Contact potential supervisors, prepare research proposal', color: 'bg-amber-600' },
              { step: 3, month: 'Aug-Oct 2025', desc: 'Apply for RTP scholarship via university (main round deadline Oct)', color: 'bg-emerald-600' },
              { step: 4, month: 'Apr-May 2025', desc: 'Apply for Australia Awards through Embassy Kathmandu (separate deadline)', color: 'bg-amber-700' },
              { step: 5, month: 'Nov 2025-Jan 2026', desc: 'Receive offer letter, accept admission and scholarship', color: 'bg-emerald-700' },
              { step: 6, month: 'Jan 2026', desc: 'Apply for Student Visa (Subclass 500) online, arrange OSHC', color: 'bg-amber-800' },
              { step: 7, month: 'Feb 2026', desc: 'Arrive in Australia, attend orientation, start your PhD! G\'day!', color: 'bg-emerald-600' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className={`size-8 rounded-full ${item.color} text-white flex items-center justify-center text-xs font-bold shrink-0`}>
                  {item.step}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-900 dark:text-white">{item.month}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* IELTS Requirement */}
      <Card className="border-amber-200 dark:border-amber-800/50">
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            📝 IELTS Requirement
          </h3>
          <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
            <p>Australian universities require proof of English proficiency. Here are the typical requirements:</p>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/20">
                <p className="font-medium text-amber-700 dark:text-amber-300">IELTS 6.5</p>
                <p>Standard requirement (overall, no band below 6.0)</p>
              </div>
              <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/20">
                <p className="font-medium text-emerald-700 dark:text-emerald-300">TOEFL iBT 79+</p>
                <p>Some accept TOEFL iBT 79+ or PTE Academic 58+</p>
              </div>
            </div>
            <p className="mt-2"><strong>Tip:</strong> Take IELTS early! IDP Nepal and British Council Nepal offer tests in Kathmandu regularly. Score is valid for 2 years. Most Australian universities require IELTS 6.5 overall with no band below 6.0. Some universities may accept TOEFL iBT 79+ or PTE Academic 58+. Australia Awards requires IELTS 6.5 minimum.</p>
          </div>
        </CardContent>
      </Card>

      {/* Document Checklist */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
            📋 Required Documents Checklist
          </h3>
          <div className="mb-3">
            <Progress value={(checkedDocs.length / requiredDocuments.length) * 100} className="h-2" />
            <p className="text-xs text-gray-500 mt-1">{checkedDocs.length}/{requiredDocuments.length} completed</p>
          </div>
          <div className="space-y-2">
            {requiredDocuments.map((doc) => (
              <button
                key={doc.id}
                onClick={() => toggleDoc(doc.id)}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
              >
                <CheckCircle2
                  className={`size-5 shrink-0 ${
                    checkedDocs.includes(doc.id) ? 'text-green-500' : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
                <span className={`text-sm ${
                  checkedDocs.includes(doc.id)
                    ? 'text-gray-400 line-through'
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {doc.label}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Scholarship Cards */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">💰 Scholarships & Funding</h3>
          <div className="mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scholarships..."
              className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          {Object.entries(scholarshipCategories).map(([category, items]) => (
            <div key={category} className="mb-4">
              <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-2">
                <Badge variant="outline" className="text-xs">{items.length}</Badge>
                {category}
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {items.slice(0, 4).map((s) => (
                  <div key={s.id} className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-700 transition-colors">
                    <p className="text-xs font-medium text-gray-900 dark:text-white">{s.title}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{s.content.slice(0, 100)}...</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Doctoral Stipend Explanation */}
      <Card className="border-emerald-200 dark:border-emerald-800/50">
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">💵 Doctoral Stipend Explained</h3>
          <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
            <p>Most Australian PhD positions in physics are funded through RTP scholarships or ARC Centre scholarships. You receive a <strong>tax-free stipend</strong> for living costs, and tuition is covered by the scholarship (tuition offset).</p>
            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/20">
                <p className="font-medium text-amber-700 dark:text-amber-300">RTP Base Stipend</p>
                <p>A$28,854/year (~A$2,405/mo)</p>
              </div>
              <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-950/20">
                <p className="font-medium text-emerald-700 dark:text-emerald-300">Go8 University Top-up</p>
                <p>A$32,000-35,000/year</p>
              </div>
              <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/20">
                <p className="font-medium text-amber-700 dark:text-amber-300">ARC/CSIRO</p>
                <p>A$35,000-42,000/year</p>
              </div>
            </div>
            <p className="mt-2">Benefits include: tax-free stipend, full tuition offset, OSHC (health insurance), conference travel allowance (especially at ARC Centres), research expense funds, and access to world-class facilities. Australian PhDs are typically 3-4 years. Cost of living varies by city (Sydney/Melbourne most expensive, Adelaide/Perth more affordable).</p>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">❓ FAQ</h3>
          <Accordion type="single" collapsible>
            {[
              { q: 'How do I apply for RTP scholarship from Nepal?', a: 'Apply directly through your chosen Australian university\'s graduate school. The RTP is administered by individual universities, not centrally. The main application round is August-October for Semester 1 (February start). You need IELTS 6.5+, a strong academic record, a research proposal, and typically need to identify a potential supervisor first. Check each university\'s scholarship page for specific deadlines.' },
              { q: 'What IELTS score do I need for Australian PhD?', a: 'Most Australian universities require IELTS 6.5 overall with no band below 6.0 for PhD admission. Some may accept TOEFL iBT 79+ or PTE Academic 58+. Take IELTS through IDP Nepal or British Council Nepal in Kathmandu. Score is valid for 2 years. Australia Awards also requires minimum IELTS 6.5. Start preparing early!' },
              { q: 'Can I apply for both RTP and Australia Awards?', a: 'Yes! RTP is administered by individual universities, while Australia Awards is a separate Australian Government program for developing countries. If you get Australia Awards, it covers everything (tuition, living, travel, OSHC). If not, you can still get RTP through the university. Apply for both to maximize your chances! Australia Awards deadline is typically April-May (through Embassy Kathmandu).' },
              { q: 'How long does Australian student visa processing take from Nepal?', a: 'Typically 4-8 weeks for Student Visa (Subclass 500). Applications are submitted online through ImmiAccount. You need a Confirmation of Enrolment (CoE) from your university and proof of funds (or scholarship letter). No need to visit the embassy in person — everything is online. Processing times can be shorter if you have all documents ready.' },
              { q: 'What are ARC Centres of Excellence?', a: 'ARC Centres of Excellence are Australia\'s premier research centres, funded by the Australian Research Council. For physics, notable ones include CQC2T (Quantum Computation at UNSW), EQUS (Engineered Quantum Systems at UQ), OzGrav (Gravitational Wave Discovery at Monash), and the Dark Matter Centre (at UniMelb). They offer generous scholarships of A$35,000-42,000/year and have world-leading researchers. Students are co-enrolled at partner universities.' },
              { q: 'Can I bring my spouse to Australia?', a: 'Yes! On a Student Visa (Subclass 500), you can include your spouse as a dependent. Your spouse will get a Student Dependent Visa (Subclass 500) which allows them to work in Australia for up to 48 hours per fortnight during your study period. After you complete your PhD, you can apply for a Post-Study Work visa (485) which allows full work rights for 2-4 years.' },
              { q: 'Is health insurance mandatory in Australia?', a: 'Yes! Overseas Student Health Cover (OSHC) is mandatory for all international students in Australia. It costs approximately A$500-600/year for singles. If you have an Australia Awards or RTP scholarship, OSHC is often included. OSHC covers doctor visits, hospital treatment, and some prescription medications. You cannot get a student visa without OSHC proof.' },
              { q: 'How competitive are Australian PhD positions for Nepali students?', a: 'Very achievable! Australia actively welcomes international PhD students, and there are dedicated pathways for students from developing countries. The RTP has allocated places for international students at each university. Australia Awards specifically targets Nepali students. Go8 universities have strong international student support. A strong MSc from TU with good grades, IELTS 6.5+, and a compelling research proposal makes you competitive.' },
              { q: 'What is the RTP stipend and how does it work?', a: 'The RTP (Research Training Program) provides a tax-free stipend of A$28,854/year (~A$2,405/month). Most Go8 universities top this up to A$32,000-35,000/year. The RTP also includes a tuition offset (full tuition coverage worth A$35,000-49,000/year). The stipend is paid fortnightly into your Australian bank account. It\'s tax-free and doesn\'t affect your visa conditions. ARC Centres and CSIRO offer higher stipends of A$35,000-42,000/year.' },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-sm text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-xs text-gray-600 dark:text-gray-400">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
