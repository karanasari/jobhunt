import React from 'react'
import { Badge } from 'lucide-react'
import { Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell } from './ui/table'

const AppliedJobTable = () => {
    return (
        <div>
            <Table>
                <TableCaption> A list of your applied job</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        [1, 2, 3, 4].map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>17-7-24</TableCell>
                                <TableCell>Frontend developer</TableCell>
                                <TableCell>Google</TableCell>
                                <TableCell><Badge>Selected</Badge></TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable