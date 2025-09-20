import React, { useState } from 'react';
import { 
  Briefcase, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Star, 
  Eye,
  MessageSquare,
  CheckCircle,
  XCircle,
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface DashboardProps {
  setCurrentView: (view: string) => void;
}

export default function Dashboard({ setCurrentView }: DashboardProps) {
  const { currentUser, jobs, proposals, updateProposal } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  if (!currentUser) return null;

  const userJobs = currentUser.type === 'client' 
    ? jobs.filter(job => job.postedBy.id === currentUser.id)
    : [];

  const userProposals = currentUser.type === 'freelancer'
    ? proposals.filter(proposal => proposal.freelancerId === currentUser.id)
    : [];

  const jobProposals = currentUser.type === 'client'
    ? proposals.filter(proposal => 
        userJobs.some(job => job.id === proposal.jobId)
      )
    : [];

  const stats = currentUser.type === 'client' 
    ? [
        { label: 'Active Jobs', value: userJobs.filter(j => j.status === 'open').length, icon: Briefcase, color: 'blue' },
        { label: 'Total Applications', value: userJobs.reduce((sum, job) => sum + job.applicants, 0), icon: Users, color: 'emerald' },
        { label: 'Jobs Posted', value: userJobs.length, icon: TrendingUp, color: 'purple' },
        { label: 'Avg Response Time', value: '2h', icon: Clock, color: 'orange' }
      ]
    : [
        { label: 'Proposals Sent', value: userProposals.length, icon: Briefcase, color: 'blue' },
        { label: 'Active Projects', value: userProposals.filter(p => p.status === 'accepted').length, icon: TrendingUp, color: 'emerald' },
        { label: 'Success Rate', value: '85%', icon: Star, color: 'purple' },
        { label: 'Earnings', value: '$12.5k', icon: DollarSign, color: 'orange' }
      ];

  const handleProposalAction = (proposalId: string, action: 'accepted' | 'rejected') => {
    updateProposal(proposalId, { status: action });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {currentUser.name}! 
            {currentUser.type === 'client' ? ' Manage your jobs and proposals.' : ' Track your applications and projects.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              blue: 'bg-blue-50 text-blue-600',
              emerald: 'bg-emerald-50 text-emerald-600',
              purple: 'bg-purple-50 text-purple-600',
              orange: 'bg-orange-50 text-orange-600'
            };
            
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'jobs', label: currentUser.type === 'client' ? 'My Jobs' : 'My Proposals' },
                { id: 'proposals', label: currentUser.type === 'client' ? 'Received Proposals' : 'Messages' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <div className="space-y-4">
                  {currentUser.type === 'client' ? (
                    <>
                      {userJobs.slice(0, 3).map(job => (
                        <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-medium text-gray-900">{job.title}</h4>
                            <p className="text-sm text-gray-600">{job.applicants} proposals received</p>
                          </div>
                          <span className="text-sm text-gray-500">{formatDate(job.postedAt)}</span>
                        </div>
                      ))}
                      {userJobs.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p>No jobs posted yet.</p>
                          <button
                            onClick={() => setCurrentView('post-job')}
                            className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Post your first job
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {userProposals.slice(0, 3).map(proposal => (
                        <div key={proposal.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-medium text-gray-900">Proposal submitted</h4>
                            <p className="text-sm text-gray-600 capitalize">Status: {proposal.status}</p>
                          </div>
                          <span className="text-sm text-gray-500">{formatDate(proposal.submittedAt)}</span>
                        </div>
                      ))}
                      {userProposals.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p>No proposals sent yet.</p>
                          <button
                            onClick={() => setCurrentView('find-work')}
                            className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Browse jobs
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Jobs/Proposals Tab */}
            {activeTab === 'jobs' && (
              <div className="space-y-6">
                {currentUser.type === 'client' ? (
                  <>
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold text-gray-900">My Jobs</h3>
                      <button
                        onClick={() => setCurrentView('post-job')}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Post New Job
                      </button>
                    </div>
                    <div className="space-y-4">
                      {userJobs.map(job => (
                        <div key={job.id} className="border border-gray-200 rounded-lg p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900 mb-2">{job.title}</h4>
                              <p className="text-gray-600 mb-3 line-clamp-2">{job.description}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>Posted {formatDate(job.postedAt)}</span>
                                <span>•</span>
                                <span>{job.applicants} proposals</span>
                                <span>•</span>
                                <span className="capitalize">{job.status}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold text-gray-900 mb-2">
                                ${job.budget.min}-${job.budget.max}
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                job.status === 'open' ? 'bg-green-100 text-green-700' :
                                job.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {job.status.replace('-', ' ')}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {job.skills.slice(0, 4).map((skill, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                {skill}
                              </span>
                            ))}
                          </div>
                          <div className="flex space-x-3">
                            <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium">
                              <Eye className="h-4 w-4" />
                              <span>View Proposals ({job.applicants})</span>
                            </button>
                            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-700">
                              <MessageSquare className="h-4 w-4" />
                              <span>Messages</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-gray-900">My Proposals</h3>
                    <div className="space-y-4">
                      {userProposals.map(proposal => {
                        const job = jobs.find(j => j.id === proposal.jobId);
                        return (
                          <div key={proposal.id} className="border border-gray-200 rounded-lg p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                  {job?.title || 'Job Title'}
                                </h4>
                                <p className="text-gray-600 mb-3 line-clamp-2">{proposal.coverLetter}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <span>Submitted {formatDate(proposal.submittedAt)}</span>
                                  <span>•</span>
                                  <span>Proposed: ${proposal.proposedRate}</span>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                proposal.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                proposal.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {proposal.status}
                              </span>
                            </div>
                            <div className="flex space-x-3">
                              <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium">
                                <Eye className="h-4 w-4" />
                                <span>View Job</span>
                              </button>
                              <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-700">
                                <MessageSquare className="h-4 w-4" />
                                <span>Contact Client</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Proposals/Messages Tab */}
            {activeTab === 'proposals' && (
              <div className="space-y-6">
                {currentUser.type === 'client' ? (
                  <>
                    <h3 className="text-lg font-semibold text-gray-900">Received Proposals</h3>
                    <div className="space-y-4">
                      {jobProposals.map(proposal => {
                        const job = jobs.find(j => j.id === proposal.jobId);
                        return (
                          <div key={proposal.id} className="border border-gray-200 rounded-lg p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center space-x-4">
                                <img
                                  src={proposal.freelancer.avatar}
                                  alt={proposal.freelancer.name}
                                  className="h-12 w-12 rounded-full object-cover"
                                />
                                <div>
                                  <h4 className="font-semibold text-gray-900">{proposal.freelancer.name}</h4>
                                  <div className="flex items-center space-x-1">
                                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                    <span className="text-sm text-gray-600">{proposal.freelancer.rating}</span>
                                  </div>
                                  <p className="text-sm text-gray-500">For: {job?.title}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold text-gray-900">${proposal.proposedRate}</div>
                                <div className="text-sm text-gray-500">{proposal.proposedDuration}</div>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 mb-4">{proposal.coverLetter}</p>
                            
                            {proposal.status === 'pending' && (
                              <div className="flex space-x-3">
                                <button
                                  onClick={() => handleProposalAction(proposal.id, 'accepted')}
                                  className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Accept</span>
                                </button>
                                <button
                                  onClick={() => handleProposalAction(proposal.id, 'rejected')}
                                  className="flex items-center space-x-1 border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
                                >
                                  <XCircle className="h-4 w-4" />
                                  <span>Decline</span>
                                </button>
                                <button className="flex items-center space-x-1 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                                  <MessageSquare className="h-4 w-4" />
                                  <span>Message</span>
                                </button>
                              </div>
                            )}
                            
                            {proposal.status !== 'pending' && (
                              <div className="flex items-center space-x-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  proposal.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {proposal.status}
                                </span>
                                <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium">
                                  <MessageSquare className="h-4 w-4" />
                                  <span>Message</span>
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                      {jobProposals.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p>No proposals received yet.</p>
                          <p className="text-sm">Post a job to start receiving proposals from freelancers.</p>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
                    <div className="text-center py-12 text-gray-500">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No messages yet.</p>
                      <p className="text-sm">Start conversations with clients to build relationships.</p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}