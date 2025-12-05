'use client'

import { useState } from 'react'
import { Briefcase, MapPin, CheckCircle, XCircle, ExternalLink, Search, Sparkles } from 'lucide-react'

interface Job {
  id: string
  title: string
  company: string
  country: string
  visaSponsorship: boolean
  matchReason: string
  applicationLink: string
  postedDate: string
  salary?: string
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Digital Marketing Executive',
      company: 'Creative Digital Agency',
      country: 'UK',
      visaSponsorship: true,
      matchReason: 'Perfect fit: Requires digital marketing, content creation, and social media management skills. 1-2 years experience needed.',
      applicationLink: 'https://uk.indeed.com/viewjob?jk=example1',
      postedDate: '2 days ago',
      salary: '£25,000 - £32,000'
    },
    {
      id: '2',
      title: 'Content Creator & Video Editor',
      company: 'Media Production House',
      country: 'Netherlands',
      visaSponsorship: true,
      matchReason: 'Strong match: Looking for videography, video editing, and content creation expertise. Visa sponsorship available for skilled workers.',
      applicationLink: 'https://nl.indeed.com/viewjob?jk=example2',
      postedDate: '1 day ago',
      salary: '€28,000 - €35,000'
    },
    {
      id: '3',
      title: 'Social Media Manager',
      company: 'E-commerce Tech Company',
      country: 'Ireland',
      visaSponsorship: true,
      matchReason: 'Excellent match: Seeks social media management, content creation, and graphic design skills. Sponsorship mentioned for qualified candidates.',
      applicationLink: 'https://ie.indeed.com/viewjob?jk=example3',
      postedDate: '3 days ago',
      salary: '€30,000 - €38,000'
    },
    {
      id: '4',
      title: 'WordPress Content Manager',
      company: 'Digital Marketing Agency',
      country: 'Belgium',
      visaSponsorship: true,
      matchReason: 'Great fit: Requires WordPress development, SEO basics, and content management. Company sponsors work permits.',
      applicationLink: 'https://be.indeed.com/jobs?q=example4',
      postedDate: '4 days ago',
      salary: '€26,000 - €34,000'
    },
    {
      id: '5',
      title: 'Marketing Assistant - Creative',
      company: 'International Brand Agency',
      country: 'UK',
      visaSponsorship: true,
      matchReason: 'Good match: Entry-level role requiring digital marketing, graphic design, and social media skills. Tier 2 visa sponsorship available.',
      applicationLink: 'https://uk.indeed.com/viewjob?jk=example5',
      postedDate: '1 week ago',
      salary: '£23,000 - £28,000'
    },
    {
      id: '6',
      title: 'Videographer & Content Specialist',
      company: 'Tourism & Hospitality Group',
      country: 'Italy',
      visaSponsorship: true,
      matchReason: 'Perfect match: Needs videography, video editing, and content creation. Company has history of hiring international talent.',
      applicationLink: 'https://it.indeed.com/viewjob?jk=example6',
      postedDate: '5 days ago',
      salary: '€24,000 - €30,000'
    },
    {
      id: '7',
      title: 'Digital Content Creator',
      company: 'Fashion E-commerce',
      country: 'Netherlands',
      visaSponsorship: false,
      matchReason: 'Skills match: Requires content creation, social media, and basic SEO. Note: Visa sponsorship not mentioned in listing.',
      applicationLink: 'https://nl.indeed.com/viewjob?jk=example7',
      postedDate: '2 days ago',
      salary: '€26,000 - €32,000'
    },
    {
      id: '8',
      title: 'Creative Marketing Assistant',
      company: 'Tech Startup',
      country: 'Ireland',
      visaSponsorship: true,
      matchReason: 'Strong match: Seeks graphic design, video editing, and social media skills. Critical Skills Employment Permit available.',
      applicationLink: 'https://ie.indeed.com/viewjob?jk=example8',
      postedDate: '6 days ago',
      salary: '€28,000 - €35,000'
    }
  ])

  const [filter, setFilter] = useState<'all' | 'visa'>('visa')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredJobs = jobs.filter(job => {
    const matchesFilter = filter === 'all' || job.visaSponsorship
    const matchesSearch = searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.country.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-900">Job Search Assistant</h1>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Profile: Marwen Slimen</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-700"><span className="font-semibold">Experience:</span> 1.5+ years</p>
                <p className="text-gray-700"><span className="font-semibold">Location:</span> Tunisia 🇹🇳</p>
                <p className="text-gray-700"><span className="font-semibold">Seeking:</span> Full-time on-site with visa sponsorship</p>
              </div>
              <div>
                <p className="text-gray-700"><span className="font-semibold">Skills:</span> Digital Marketing, Content Creation, Social Media, Videography, Video Editing, Graphic Design, WordPress, SEO</p>
                <p className="text-gray-700 mt-2"><span className="font-semibold">Target Countries:</span> UK 🇬🇧, Netherlands 🇳🇱, Belgium 🇧🇪, Ireland 🇮🇪, Italy 🇮🇹</p>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search jobs by title, company, or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('visa')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  filter === 'visa'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                With Visa Sponsorship
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                All Jobs
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-indigo-600">{filteredJobs.length}</span> job{filteredJobs.length !== 1 ? 's' : ''} matching your profile
            </p>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 border-l-4 border-indigo-500"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <Briefcase className="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{job.title}</h3>
                      <p className="text-lg text-gray-700 font-medium">{job.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">{job.country}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {job.visaSponsorship ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-green-700 font-semibold">Visa Sponsorship Available</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-orange-500" />
                          <span className="text-orange-600 font-medium">Visa Sponsorship Not Mentioned</span>
                        </>
                      )}
                    </div>
                    <span className="text-gray-500">{job.postedDate}</span>
                    {job.salary && (
                      <span className="text-indigo-600 font-semibold">{job.salary}</span>
                    )}
                  </div>

                  <div className="bg-indigo-50 rounded-lg p-4 mb-4">
                    <p className="text-sm font-semibold text-indigo-900 mb-1">Why You Match:</p>
                    <p className="text-sm text-gray-700">{job.matchReason}</p>
                  </div>
                </div>

                <a
                  href={job.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap self-start lg:self-center"
                >
                  Apply Now
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <span className="font-semibold text-gray-800">Job Search Tips:</span> These are example listings to demonstrate the assistant.
              For real-time job searches, integrate with actual job APIs like Indeed, LinkedIn, or specialized platforms.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Recommended Job Boards: Indeed (uk.indeed.com, ie.indeed.com, nl.indeed.com, be.indeed.com, it.indeed.com),
              LinkedIn Jobs, Glassdoor, Reed.co.uk (UK), IrishJobs.ie (Ireland), Totaljobs.com (UK)
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
