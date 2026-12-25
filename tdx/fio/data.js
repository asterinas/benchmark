window.BENCHMARK_DATA = {
  "lastUpdate": 1798159695628,
  "repoUrl": "https://github.com/asterinas/asterinas",
  "entries": {
    "ext2_seq_write_bw_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "f40d6222dc140cc278bd110757b52f3f0fb496aa",
          "message": "Add missing `.PHONY`",
          "timestamp": "2026-10-18T15:44:25Z",
          "url": "https://github.com/asterinas/asterinas/commit/f40d6222dc140cc278bd110757b52f3f0fb496aa"
        },
        "date": 1792620521133,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2137.42073",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5550.124602",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710613237,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2099.455977",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5437.085581",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797345826,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2133.950625",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5193.257987",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882050108,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2065.661107",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5380.426214",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969589081,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2036.765595",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "4979.405044",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057797570,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2269.958126",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5222.24013",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143811127,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "1964.73713",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5287.377168",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231400176,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "1956.086123",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5532.675556",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317200801,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2132.616236",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5097.426761",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407016785,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2191.900993",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5161.584155",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491706411,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2318.935445",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5730.601093",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577437307,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2294.263921",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5393.233411",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664965671,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2349.25321",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5796.432238",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747237747,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2174.112834",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "4952.376723",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839548092,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2069.270717",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5977.122609",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923524023,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2093.097395",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5049.367257",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354181357,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2048.339569",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5750.720531",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441356949,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2242.790969",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "4833.327594",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526492491,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2085.803552",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5239.742391",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611750101,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2160.874725",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5158.618867",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699313867,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2038.172269",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5135.028535",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794788120685,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2013.566406",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5084.676432",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871770273,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2066.367609",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5817.316184",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959066718,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2032.863498",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5130.238922",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046003889,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2212.623297",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5241.992719",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131316606,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "1963.18072",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5751.0408",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218279023,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2149.050336",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5572.344376",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304169812,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2146.072672",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5707.466636",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389015572,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2143.835564",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "6123.739217",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477139635,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2031.151904",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5385.689115",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562229117,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2089.496888",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5252.348546",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648540707,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2126.270602",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5628.630073",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735985191,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2195.166425",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "6063.065408",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822824349,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2100.663325",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5997.628147",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916411651,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2115.178448",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5567.685524",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998015141,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2002.541404",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5504.495956",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086933050,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2181.373653",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "6117.253188",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169598915,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2208.674963",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5371.858139",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259011504,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2259.688359",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5189.176723",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344699503,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2178.850306",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5311.239087",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432387348,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "1968.819763",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5090.74848",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520432660,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2294.01628",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "6192.641857",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604336639,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2169.56917",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5950.367088",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688085782,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2268.15484",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5380.700016",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775384642,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2195.616819",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5075.999395",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863961045,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2072.174186",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5237.478244",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "9712aa12f34f022364dee30293bbc41bef15b5fc",
          "message": "Use flake outputs for QEMU and vDSO in Docker images\n\n- Move Nix installation, flake configuration, and `flake.lock` channel\n  setup together into the OSDK Docker image so `osdk-dev` can build\n  `.#qemu` and provide a working Nix setup to downstream Docker images,\n  while keeping Asterinas-specific Nix utilities in\n  `prebuilt-nix-packages`.\n- Disabling GTK, SDL, SPICE, audio, and smart-card backends in\n  `qemu.nix` also removes them from `nix develop`, which shares this\n  package.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-27T02:32:59Z",
          "url": "https://github.com/asterinas/asterinas/commit/9712aa12f34f022364dee30293bbc41bef15b5fc"
        },
        "date": 1796961618938,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2028.813806",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5002.006271",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117609354,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2154.69624",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5358.218814",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204572711,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2147.762389",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5408.673014",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291143831,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "1842.567577",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "6305.480005",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378952505,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2353.5275",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5348.450013",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464667318,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2225.383921",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5190.273056",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551137613,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2150.184039",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5745.970592",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637120348,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2030.633231",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5265.838406",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722434419,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2083.627663",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5610.2041",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809110639,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2099.680588",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5425.42815",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895831226,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2068.381066",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5923.776264",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986455430,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2147.492247",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5165.477492",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072941297,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2069.905197",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5709.816307",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159695134,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file write bandwidth on Linux",
            "value": "2028.441484",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file write bandwidth on Asterinas",
            "value": "5680.736315",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ],
    "ext2_seq_read_bw_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710613861,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10240.259356",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9732.837532",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797346443,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9955.311677",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9706.266882",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882050681,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10016.621303",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9689.080893",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969589533,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9742.148794",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9717.004193",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057798212,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9973.315547",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9679.612346",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143811763,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9033.287049",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9507.626631",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231400601,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10205.258239",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9799.536784",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317202336,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9778.271876",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9223.486348",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407017392,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10192.94808",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10028.57495",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491707073,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9500.076959",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9981.829899",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577437796,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9999.949111",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9733.068216",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664966310,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10199.344329",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9875.410985",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747238254,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9932.610234",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9919.964534",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839549545,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9665.299427",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9422.619425",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923524715,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9557.758548",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9478.308739",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354181988,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10089.255436",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9963.710687",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441357295,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10448.567381",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9451.654204",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526493265,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10475.756684",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9928.814427",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611750600,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10043.810607",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9869.864073",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699314479,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9326.811993",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9575.133279",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794788120982,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10428.94872",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9941.1141",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871770756,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10287.434318",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9358.080217",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959067128,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9261.203249",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9349.041582",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046004553,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10091.929278",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9957.513665",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131317079,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10440.828967",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9844.373446",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218279539,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9620.515194",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9630.235396",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304170220,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9444.345702",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9604.094658",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389016073,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9074.348875",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9387.796564",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477140077,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9359.663551",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9316.609451",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562229556,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9943.704057",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10068.284126",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648541203,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9230.322995",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9907.193006",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735985571,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10425.016599",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9686.973276",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822824760,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10352.298581",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10046.81999",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916412008,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10336.842725",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10039.521974",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998015661,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10327.15398",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9866.917604",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086933724,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10354.752224",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9930.492131",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169599290,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10456.693763",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9874.960102",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259012315,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9790.372322",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9877.875114",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344700141,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10147.870248",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9910.328217",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432387744,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9608.28892",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9180.71536",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520433184,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10387.855437",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9925.511445",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604337275,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9820.75975",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10013.507063",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688086473,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10030.588195",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10111.443082",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775385141,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10363.895715",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9994.475599",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863961827,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10353.609288",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9901.960664",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "9712aa12f34f022364dee30293bbc41bef15b5fc",
          "message": "Use flake outputs for QEMU and vDSO in Docker images\n\n- Move Nix installation, flake configuration, and `flake.lock` channel\n  setup together into the OSDK Docker image so `osdk-dev` can build\n  `.#qemu` and provide a working Nix setup to downstream Docker images,\n  while keeping Asterinas-specific Nix utilities in\n  `prebuilt-nix-packages`.\n- Disabling GTK, SDL, SPICE, audio, and smart-card backends in\n  `qemu.nix` also removes them from `nix develop`, which shares this\n  package.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-27T02:32:59Z",
          "url": "https://github.com/asterinas/asterinas/commit/9712aa12f34f022364dee30293bbc41bef15b5fc"
        },
        "date": 1796961619166,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10016.222848",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9736.098571",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797031036706,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10212.105372",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9920.205704",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117609772,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10466.518822",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10420.182712",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204573255,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9567.269037",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10284.802419",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291144388,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10451.597735",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10424.534259",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378953051,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9426.383775",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10388.023208",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464667857,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9038.624247",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "9888.539025",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551138867,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10497.933845",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10157.558994",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637120934,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10063.680923",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10305.31236",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722434837,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9891.045097",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10153.668815",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809111095,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9859.25259",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10354.060171",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895831752,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9771.844169",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "5909.337755",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986455912,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "10209.347644",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10366.433244",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072941865,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9364.707151",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10057.46293",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159695450,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (buffered I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=0",
        "display": true,
        "benches": [
          {
            "name": "Average buffered I/O file read bandwidth on Linux",
            "value": "9811.773544",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average buffered I/O file read bandwidth on Asterinas",
            "value": "10232.216858",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ],
    "ext2_seq_write_bw_direct_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "chinqrw@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "00a4842d976db6723b8224be2e57ac8105f13ee2",
          "message": "Show why `cargo osdk run --coverage` failed in `basic_coverage`\n\nSigned-off-by: Ruowen Qin <chinqrw@gmail.com>",
          "timestamp": "2026-10-18T05:30:19Z",
          "url": "https://github.com/asterinas/asterinas/commit/00a4842d976db6723b8224be2e57ac8105f13ee2"
        },
        "date": 1792538076196,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1523.955883",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1643.740891",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710613543,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1443.532507",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1646.978169",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797346106,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1511.643246",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1464.140864",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882050374,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1451.503695",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1395.199101",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969589305,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1471.683445",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1431.156385",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057797889,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1491.292541",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1504.927136",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143811442,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1553.574303",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1622.162607",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231400382,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1654.816947",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1645.088707",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317201030,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1300.836761",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1613.953356",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407017083,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1439.486386",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1458.009093",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491706742,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1449.058952",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1635.995632",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577437540,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1389.689845",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1509.712796",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664965973,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1572.582968",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1586.113747",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747238023,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1592.595075",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "2261.08621",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839548312,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1565.141666",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1680.716327",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923524351,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1579.17141",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1599.247418",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354181648,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1562.734744",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1463.045776",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441357119,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1500.895863",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1479.690189",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526492904,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1522.181098",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1447.396613",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611750322,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1590.582103",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1560.855838",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699314175,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1431.761254",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1553.631153",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794788120834,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1553.022348",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1492.895347",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871770513,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1289.276218",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1573.585251",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959066939,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1462.621559",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1606.067483",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046004222,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1551.818134",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1746.313013",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131316858,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1635.77322",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1866.33164",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218279262,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1734.331888",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1504.848093",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304170033,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1418.840277",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1504.122399",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389015814,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1503.304794",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1550.784989",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477139821,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1597.503456",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1726.076809",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562229351,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1435.398964",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1505.379862",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648540958,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1488.395121",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1373.025306",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735985395,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1419.811045",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1463.530084",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822824549,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1462.980384",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1462.897635",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916411818,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1558.012113",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1491.90936",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998015409,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1549.110897",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1587.535357",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086933361,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1343.981861",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1654.694113",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169599067,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1438.853902",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1591.525515",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259011894,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1485.059667",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1401.686875",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344699801,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1472.576589",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1537.955944",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432387538,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1461.228728",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1542.596366",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520432914,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1422.651302",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1485.064131",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604336947,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1449.217321",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1488.492622",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688086140,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1414.513589",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1539.770396",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775384886,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1455.514413",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1829.83206",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863961453,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1497.204365",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1531.579376",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797031036502,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1447.041244",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1560.823019",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117609580,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1258.059148",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1379.0552",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204572980,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1455.020627",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1462.353318",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291144137,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1431.04814",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1315.200901",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378952741,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1409.735852",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1572.46378",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464667600,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1447.826192",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1542.187547",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551137993,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1408.479821",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1212.736665",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637120665,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1375.503567",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1493.940358",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722434618,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1463.999325",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1587.08217",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809110870,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1436.526734",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1522.333438",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895831473,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1445.004914",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1573.525442",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986455691,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1436.321677",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1357.227058",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072941556,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1413.471741",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1338.183462",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159695289,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file write bandwidth on Linux",
            "value": "1196.966639",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file write bandwidth on Asterinas",
            "value": "1423.05788",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ],
    "ext2_seq_read_bw_direct_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710614173,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "902.594709",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2246.666956",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797346796,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "872.364565",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2530.188586",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882050918,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "925.243724",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2202.113407",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969589820,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "847.293363",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2217.024009",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057798497,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "953.523536",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2401.246484",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143812175,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "887.747021",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2169.450592",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231400816,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "948.123423",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2116.707746",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317202561,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "844.147667",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2199.953363",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407017727,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "930.245381",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2208.184602",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491707410,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "985.116815",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2105.760722",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577438051,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "925.453437",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2229.44951",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664966596,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "935.603551",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2253.36729",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747238466,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "966.652395",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2210.176876",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839549730,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "949.140532",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2201.809323",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923525068,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "952.537884",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2269.211115",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354182337,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "872.742048",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2102.961052",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441357463,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "871.013691",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2173.707768",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526493621,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "952.139429",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2257.309896",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611750862,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "842.28122",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2007.342363",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699314730,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "878.877854",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2179.023995",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794788121181,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "876.674169",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2261.881642",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871771043,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "932.457854",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2427.82762",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959067359,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "887.201767",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2122.328057",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046004849,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "950.965036",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2149.339105",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131317364,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "864.007498",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2121.111722",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218279784,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "944.118948",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2228.222689",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304170437,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "875.604632",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2149.328619",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389016306,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "953.376736",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2268.519062",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477140275,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "870.833659",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2039.480896",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562229772,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "966.724975",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2234.860108",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648541450,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "870.76026",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2107.302114",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735985747,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "953.523536",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2403.249244",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822824977,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "928.714476",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2234.681852",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916412162,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "916.907628",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2148.29054",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998015923,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "947.001458",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2191.365611",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086934008,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "962.855769",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2233.968828",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169599458,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "960.234355",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2234.430197",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259012680,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "942.461169",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2020.313119",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344700388,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "950.881151",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2167.751916",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432388239,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "936.819887",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2051.119973",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520433455,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "936.568231",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2019.400867",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604337567,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "895.265236",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2148.626081",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688086757,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "950.031812",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2211.990895",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775385430,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "956.36607",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2222.623349",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863962212,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "927.656634",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2218.47103",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "9712aa12f34f022364dee30293bbc41bef15b5fc",
          "message": "Use flake outputs for QEMU and vDSO in Docker images\n\n- Move Nix installation, flake configuration, and `flake.lock` channel\n  setup together into the OSDK Docker image so `osdk-dev` can build\n  `.#qemu` and provide a working Nix setup to downstream Docker images,\n  while keeping Asterinas-specific Nix utilities in\n  `prebuilt-nix-packages`.\n- Disabling GTK, SDL, SPICE, audio, and smart-card backends in\n  `qemu.nix` also removes them from `nix develop`, which shares this\n  package.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-27T02:32:59Z",
          "url": "https://github.com/asterinas/asterinas/commit/9712aa12f34f022364dee30293bbc41bef15b5fc"
        },
        "date": 1796961619438,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "933.286221",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2067.70828",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797031036910,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "932.060565",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2188.78614",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117609975,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "877.586421",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2120.545496",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204573538,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "940.227725",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2237.397637",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291144623,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "935.58258",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2437.830935",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378953294,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "881.958939",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2135.477069",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464668128,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "908.101082",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2224.972136",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551139227,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "855.48266",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2147.954999",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637121197,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "871.819311",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2147.577515",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722435045,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "952.170886",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2157.402574",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809111380,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "877.817105",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2241.92744",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895832721,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "869.564895",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "1653.252275",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986456158,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "950.252011",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2262.122812",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072942114,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "835.150975",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2281.825358",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159695626,
        "tool": "customBiggerIsBetter",
        "title": "[Ext2] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/ext2/fio-test -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O file read bandwidth on Linux",
            "value": "822.465593",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O file read bandwidth on Asterinas",
            "value": "2269.546656",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ],
    "nvme_seq_write_bw_direct_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "le-monde-bleu",
            "username": "le-monde-bleu",
            "email": "2301110750@stu.pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "586d02fb8fea5e5a78680e46e3cb6a4611c4f4b3",
          "message": "Fix parent of dynamically created SysTree inodes",
          "timestamp": "2026-10-14T09:26:36Z",
          "url": "https://github.com/asterinas/asterinas/commit/586d02fb8fea5e5a78680e46e3cb6a4611c4f4b3"
        },
        "date": 1792451668492,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1442.838032",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6608.793867",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "chinqrw@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "00a4842d976db6723b8224be2e57ac8105f13ee2",
          "message": "Show why `cargo osdk run --coverage` failed in `basic_coverage`\n\nSigned-off-by: Ruowen Qin <chinqrw@gmail.com>",
          "timestamp": "2026-10-18T05:30:19Z",
          "url": "https://github.com/asterinas/asterinas/commit/00a4842d976db6723b8224be2e57ac8105f13ee2"
        },
        "date": 1792538075479,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1685.286375",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7633.483544",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710612311,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1718.941852",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7547.448744",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797345227,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1636.013908",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6401.974805",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882049529,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2008.986316",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6953.667064",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969588446,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1759.396271",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6142.224155",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057797013,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1691.423958",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6336.890343",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143810451,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1872.627076",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6291.592313",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231399725,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1764.935899",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7270.826676",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317200365,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1607.135674",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6540.951678",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407016180,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1829.614975",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7735.708196",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491705741,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2083.504924",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7873.521162",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577436828,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1886.313615",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7282.392353",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664963841,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1415.800184",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7154.341533",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747237327,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1534.372099",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6657.34245",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839547665,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1985.886658",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6283.004561",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923523242,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1670.92986",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7294.943682",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354180670,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1724.868344",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6874.982708",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441356599,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1711.235782",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6610.628856",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526491733,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1735.214385",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6504.849567",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611749560,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1620.779756",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6801.54118",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699313285,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1720.74168",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6408.748538",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871769697,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1899.282034",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6595.183486",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959066303,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1672.377923",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6233.459841",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046003219,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1505.757223",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7661.868213",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131316181,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1422.951713",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6251.36934",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218278533,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1673.909305",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6532.74141",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304169360,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2055.226338",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7122.632911",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389015073,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2062.465417",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6465.234762",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477138410,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1626.617351",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7874.506813",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562228653,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1613.602091",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6760.720524",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648540241,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1672.444633",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6463.84017",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735984839,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1655.95187",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7345.841052",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822823945,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1821.539348",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7134.764814",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916411310,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2033.606617",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7442.288108",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998014632,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1679.774695",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6559.962171",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086932550,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2105.772579",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7467.202025",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169597758,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1597.029023",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6837.297264",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259010721,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1894.813216",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6440.404731",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344698951,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1651.54499",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6405.288272",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432386923,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1652.060947",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6390.818068",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520432120,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1499.782405",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6664.860665",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604336008,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1683.118818",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7671.693272",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688085137,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1805.320132",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7726.313049",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775384165,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1725.14256",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7563.082856",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863960302,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1992.249223",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6688.149305",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797031035561,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1541.130147",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6483.416888",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117608945,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1862.001269",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6684.919723",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204571655,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1343.838021",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7109.347586",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291143196,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1769.76302",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "5987.172773",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378951939,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2184.791378",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6646.615625",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464666815,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "2066.57777",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7475.789777",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551136329,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1611.566994",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6393.743565",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637119837,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1755.492013",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6531.734787",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722433918,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1677.666851",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6527.760724",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809110169,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1802.275567",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6608.017928",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895830644,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1714.84527",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6846.954552",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986454993,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1781.146176",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6778.944593",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072940800,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1654.583073",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "6970.339256",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159694783,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential writes (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O write bandwidth on Linux",
            "value": "1712.244806",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O write bandwidth on Asterinas",
            "value": "7509.742328",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ],
    "nvme_seq_read_bw_direct_no_iommu": [
      {
        "commit": {
          "author": {
            "name": "Tonyyang0606",
            "username": "Tonyyang0606",
            "email": "146299767+Tonyyang0606@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600",
          "message": "Fix `F_DUPFD` to check `RLIMIT_NOFILE`\n\n`fcntl(F_DUPFD)` and `fcntl(F_DUPFD_CLOEXEC)` accepted any minimum FD.\nThey returned descriptors above the soft `RLIMIT_NOFILE` limit, and a\nlarge minimum such as `INT_MAX` grew the FD table until the heap\nallocation failed and the kernel aborted. Linux rejects a minimum FD\nthat is not below the limit with `EINVAL`, as `do_dup3` already does.",
          "timestamp": "2026-10-17T03:49:31Z",
          "url": "https://github.com/asterinas/asterinas/commit/b6c7d55ce6552b4aa85d0b6d866f50cb9ce62600"
        },
        "date": 1792710612868,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1827.460949",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10287.256062",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792797345532,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1752.09006",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10325.518218",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792882049800,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1787.709831",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10199.533071",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "ceb65e3f850096d30283137845ac01ad51dfcdaf",
          "message": "Fix PVH boot to parse VMM records without assuming alignment\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-21T02:06:53Z",
          "url": "https://github.com/asterinas/asterinas/commit/ceb65e3f850096d30283137845ac01ad51dfcdaf"
        },
        "date": 1792969588740,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1798.950453",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9897.881744",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "3ed4fc4374065dbee49a6c93f96703d1a3e9aad2",
          "message": "Remove the ineffective /github/home symlinks from the Docker images\n\nGitHub mounts a runner directory over /github/home in container jobs,\nso these links are never visible there, and nothing else uses them.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-10-26T09:27:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/3ed4fc4374065dbee49a6c93f96703d1a3e9aad2"
        },
        "date": 1793057797282,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1842.077952",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10125.210747",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5a55fa2264a589c115f39b1dafc402c49e26090a",
          "message": "Correct `chown`/`chgrp`'s `impl` block",
          "timestamp": "2026-10-27T05:31:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/5a55fa2264a589c115f39b1dafc402c49e26090a"
        },
        "date": 1793143810799,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1785.769984",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10394.094402",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ray Lee",
            "username": "hburaylee",
            "email": "hburaylee@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e0d8b839f95f608c8a7e9c8942e01614a3b3b260",
          "message": "Fix vDSO realtime clock to keep sub-second offset\n\nSigned-off-by: Ray Lee <hburaylee@gmail.com>",
          "timestamp": "2026-10-06T14:33:44Z",
          "url": "https://github.com/asterinas/asterinas/commit/e0d8b839f95f608c8a7e9c8942e01614a3b3b260"
        },
        "date": 1793231399924,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1862.713722",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10290.915556",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "986c709158bfdc7bce535f0d03a5d93f7465dfe6",
          "message": "Allow `CAP_SYS_ADMIN` to remove another user's semaphore set\n\n`semctl(IPC_RMID)` only accepts a caller whose effective UID matches the\nowner or the creator of the set, so a privileged process cannot remove a\nset that another user created. The call site marks the check as\nincomplete:\n\n    // TODO: Consider capabilities in addition to UIDs.\n\nMove the decision into `IpcNamespace` and also accept a caller holding\n`CAP_SYS_ADMIN` in the IPC namespace's owning user namespace. `EPERM` is\nstill returned when neither the UID nor the capability allows removal.\n\nAdd a regression test that a privileged process removes a set owned by\nanother user, and that a user which is neither the owner nor privileged\nstill gets `EPERM`. The test also requires that a child which keeps root's\nother capabilities but drops `CAP_SYS_ADMIN` is refused, so the capability\ncannot stand in for a UID-zero bypass, and that the unprivileged owner can\nstill remove its own set.\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-26T09:26:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/986c709158bfdc7bce535f0d03a5d93f7465dfe6"
        },
        "date": 1793317200577,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1829.264482",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9905.515301",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793407016479,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1773.396911",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10634.142505",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793491706075,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1743.638622",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10150.984488",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "7861bff17133b941cf89329917033541d14813ab",
          "message": "Fix some format issues in `time`",
          "timestamp": "2026-10-30T03:55:32Z",
          "url": "https://github.com/asterinas/asterinas/commit/7861bff17133b941cf89329917033541d14813ab"
        },
        "date": 1793577437067,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1702.199313",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10367.943178",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5fa2457fa8ffb20d4ac16accfeea0e6278b596a5",
          "message": "Fix virtio-mmio to skip unrecognized devices\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-10-26T08:21:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fa2457fa8ffb20d4ac16accfeea0e6278b596a5"
        },
        "date": 1793664965363,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1868.879287",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10414.7092",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2ea21cd392606e83760d470b5ed04ea136312f8d",
          "message": "Free disk space before running OSDK tests\n\nMount and remove unused host SDK directories in both OSDK test containers, matching the cleanup used by the other x86 CI jobs. This provides more disk space for OSDK builds and tests on GitHub-hosted runners.",
          "timestamp": "2026-11-02T07:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/2ea21cd392606e83760d470b5ed04ea136312f8d"
        },
        "date": 1793747237538,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1766.539293",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10284.141822",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Qingsong Chen",
            "username": "cqs21",
            "email": "changxian.cqs@antgroup.com"
          },
          "id": "925f829a3e64bd91bd9b48435b81173dfbc2860c",
          "message": "Fix the development cache workflow path filter\n\nWatch the workflow itself instead of the old push_cachix_pkgs.yml path.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-04T06:44:05Z",
          "url": "https://github.com/asterinas/asterinas/commit/925f829a3e64bd91bd9b48435b81173dfbc2860c"
        },
        "date": 1793839547882,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1786.50398",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9801.780714",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "1sh1ro",
            "username": "1sh1ro",
            "email": "2855020996@qq.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "6ea3fd644298cd4827f2c9f9c3018138bf9c03fa",
          "message": "Enforce the `noexec`, `nodev`, and `nosymfollow` mount flags\n\nThe three flags were parsed into `PerMountFlags` and reported to user\nspace through `Display` and `statfs`, but nothing consulted them:\n\n- `execve` of a file on a `noexec` mount succeeded, and so did an\n  executable `mmap` of it, a later `mprotect` that added the execute\n  permission, and an `X_OK` probe through the `access` family.\n- Opening a device special file on a `nodev` mount succeeded.\n- Path resolution followed symlinks on a `nosymfollow` mount.\n\nAdd the checks at the enforcement points: the executable open path, the\nnon-`O_PATH` device-node open funnel, the symlink following branch of the\npath resolver, the `X_OK` check of the `access` family, and the\nfile-backed `mmap` path.\n\nAn executable mapping of a file on a `noexec` mount is refused with\n`EPERM`. The other mappings do not get the execute permission, so a later\n`mprotect` cannot grant it either and fails with `EACCES`.\n\nPreserve `mmap` error precedence for `O_PATH` descriptors and update the\nexisting I/O tests to expect `EBADF`. Update the mount flag coverage in\nthe Linux Compatibility documentation.\n\nAdd a regression test that covers the three flags, including the mapping\nand access paths, and that removes its fixtures afterwards. Unblocklist\nthe gVisor tests that cover the `execve`, `mmap`, and `mprotect`\nbehavior.\n\nFixes #4062\n\nSigned-off-by: 1sh1ro <2855020996@qq.com>",
          "timestamp": "2026-10-29T16:11:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/6ea3fd644298cd4827f2c9f9c3018138bf9c03fa"
        },
        "date": 1793923523646,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1776.144153",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10479.940461",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "harry",
            "username": "Cosh-y",
            "email": "ambition0316@126.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6da091ce419013c8cb0a982c992de274e3e26132",
          "message": "Make 'gpm_space.rs' architecture-agnostic",
          "timestamp": "2026-11-03T09:56:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/6da091ce419013c8cb0a982c992de274e3e26132"
        },
        "date": 1794354181027,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1712.0768",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9998.145578",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dragon",
            "username": "eternalcomet",
            "email": "mydragonos@outlook.com"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "37a5972d141a6799d80b23ceeaa8d2e6bcae883f",
          "message": "Check visible mountpoints without holding the `children` lock\n\nChecking whether a mountpoint is under the resolver's root walks its\nancestor dentries. After a concurrent rename and rmdir, one of these\ntemporary references may be the last one, and dropping it may sleep while\nreclaiming the inode. Clone the child mounts first and check them after\nreleasing the spin lock.\n\nFixes #4181",
          "timestamp": "2026-11-04T05:29:39Z",
          "url": "https://github.com/asterinas/asterinas/commit/37a5972d141a6799d80b23ceeaa8d2e6bcae883f"
        },
        "date": 1794441356782,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1768.384768",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10291.009927",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "831edaa368c3a766ad581138750174cfc783525d",
          "message": "Prefer `device ID` over `device id`",
          "timestamp": "2026-11-10T09:31:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/831edaa368c3a766ad581138750174cfc783525d"
        },
        "date": 1794526492105,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1740.576811",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10250.430441",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794611749761,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1833.437773",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10436.026537",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794699313584,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "2015.29049",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10039.542945",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4",
          "message": "Fix error checks in `set_priority`",
          "timestamp": "2026-11-13T06:07:12Z",
          "url": "https://github.com/asterinas/asterinas/commit/a0de2258c56b03ba1a6aa417a05f10bdc0f54ff4"
        },
        "date": 1794788120491,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1771.383666",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10458.507782",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "32ba2886a57c12401e53e11b37b6d7c4e9d87cbf",
          "message": "Fix a race between UDP socket close and packet delivery\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T09:26:54Z",
          "url": "https://github.com/asterinas/asterinas/commit/32ba2886a57c12401e53e11b37b6d7c4e9d87cbf"
        },
        "date": 1794871769989,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1758.381453",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10029.476716",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "e87d8425f987820431bd35068ef2d4489bdcc735",
          "message": "Enable the gVisor `ProcFilesystems.OverflowID` test\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-11-16T03:29:23Z",
          "url": "https://github.com/asterinas/asterinas/commit/e87d8425f987820431bd35068ef2d4489bdcc735"
        },
        "date": 1794959066502,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1765.679469",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10490.080089",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tao Su",
            "username": "taosue",
            "email": "st498824@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "019cad00b389553013a0bcb304608874bc3831a0",
          "message": "Add device model regression tests",
          "timestamp": "2026-10-15T09:00:17Z",
          "url": "https://github.com/asterinas/asterinas/commit/019cad00b389553013a0bcb304608874bc3831a0"
        },
        "date": 1795046003548,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1803.270543",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10661.49958",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tate.thl@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7fecb4ffabc72d0767277a9ffb66168bc512034c",
          "message": "Fix the futex requeue regression test timeout\n\nFUTEX_WAIT_BITSET uses an absolute CLOCK_MONOTONIC deadline unless\nFUTEX_CLOCK_REALTIME is set. Use the matching clock so the five-second\ntimeout lets pthread_join finish even when the worker is never woken.\n\nFixes: 0a6d18d8d (\"Match futex requeue semantics to Linux\")",
          "timestamp": "2026-11-19T12:48:20Z",
          "url": "https://github.com/asterinas/asterinas/commit/7fecb4ffabc72d0767277a9ffb66168bc512034c"
        },
        "date": 1795131316402,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1725.854951",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10130.642317",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795218278769,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1715.872607",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9905.557243",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795304169584,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1712.936624",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10482.666731",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zhuowei shao",
            "username": "joey-shao",
            "email": "zhuoweishao0@gmail.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "12374d1337d21f2d0dbe39c5cab340b41c58e553",
          "message": "Add x86-64 ptrace floating-point regset",
          "timestamp": "2026-11-10T04:59:50Z",
          "url": "https://github.com/asterinas/asterinas/commit/12374d1337d21f2d0dbe39c5cab340b41c58e553"
        },
        "date": 1795389015319,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1769.076821",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "9703.876152",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "5dd4a20aebef41db0ba441d4ac42ea2b0a31e625",
          "message": "Add `useful-issue-links` code guideline",
          "timestamp": "2026-11-19T16:58:22Z",
          "url": "https://github.com/asterinas/asterinas/commit/5dd4a20aebef41db0ba441d4ac42ea2b0a31e625"
        },
        "date": 1795477139454,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1797.692174",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10662.432803",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5",
          "message": "Bump Docker image version to 0.19.0-20261119",
          "timestamp": "2026-11-17T03:15:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/879e2c51cc3e8776b9b385645c6b0bbe45b7dbd5"
        },
        "date": 1795562228904,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1832.577949",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10619.284332",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "lwz23",
            "username": "lwz23",
            "email": "160561672+lwz23@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "d34efb494a73ae12f45f4d962a6f35c43a4b3d3d",
          "message": "Return an error for out-of-range offsets in VmIoOnce",
          "timestamp": "2026-11-25T09:22:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/d34efb494a73ae12f45f4d962a6f35c43a4b3d3d"
        },
        "date": 1795648540471,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1800.712043",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10591.098891",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "493b2bc9c60c834f0f6127219707d7f5a89425a5",
          "message": "Add regression tests for page-cache writeback failures",
          "timestamp": "2026-11-23T12:09:57Z",
          "url": "https://github.com/asterinas/asterinas/commit/493b2bc9c60c834f0f6127219707d7f5a89425a5"
        },
        "date": 1795735985019,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1797.440519",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10153.889014",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "a97b435bf5b95f5839cc8acaa773e31463f04602",
          "message": "Fix console font behavior",
          "timestamp": "2026-11-27T04:36:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/a97b435bf5b95f5839cc8acaa773e31463f04602"
        },
        "date": 1795822824139,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1816.304212",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10667.937772",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "48e416034c7978c8b26a471c327d7d1bd65a1e44",
          "message": "Revise FPU load/save safety comments",
          "timestamp": "2026-11-23T15:52:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/48e416034c7978c8b26a471c327d7d1bd65a1e44"
        },
        "date": 1795916411500,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1780.223073",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10516.105485",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "706ea31bb608f5cdd14e1903fc383493ac7abe77",
          "message": "Defer BIO completion to the softirq context",
          "timestamp": "2026-11-27T08:14:08Z",
          "url": "https://github.com/asterinas/asterinas/commit/706ea31bb608f5cdd14e1903fc383493ac7abe77"
        },
        "date": 1795998014884,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1803.553655",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10955.989204",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "QcN3ep",
            "username": "QcN3ep",
            "email": "qc_n3ep@outlook.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "8c3943b217c97c05123b1af301f660cfa380e557",
          "message": "Add LoongArch FPU and SIMD support",
          "timestamp": "2026-11-25T17:46:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/8c3943b217c97c05123b1af301f660cfa380e557"
        },
        "date": 1796086932803,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1766.392494",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10711.568583",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "asta",
            "username": "fnnx1",
            "email": "fmxi666@outlook.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f540f1254a1649be12341920adc5b7e70af210e2",
          "message": "Stop unwinding non-unwindable OSDK test panics\n\nA panic that reaches a non-unwinding ABI boundary invokes the test panic handler again. Check whether unwinding is allowed before rethrowing so the test kernel reports the panic and exits with failure.",
          "timestamp": "2026-11-29T04:13:10Z",
          "url": "https://github.com/asterinas/asterinas/commit/f540f1254a1649be12341920adc5b7e70af210e2"
        },
        "date": 1796169598713,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1758.800879",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10347.517122",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Philipp Schuster",
            "username": "phip1611",
            "email": "philipp.schuster@cyberus-technology.de"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "141dcb21256cd237e7a91a4eb5a69b09d923c0d0",
          "message": "Bump `uefi` to 0.41.0 and `uefi-raw` to 0.17.0\n\nBump `uefi` from 0.37.0 (2026-03-22) to 0.41.0 (2026-09-21) and\n`uefi-raw` from 0.14.0 (2026-03-22) to 0.17.0 (2026-09-21).\n\nThese releases mainly fix soundness bugs where the safe wrappers trusted\nvalues reported by the firmware. Several fixes cover code paths of the\nEFI stub:\n\n- `boot::memory_map()` and `boot::exit_boot_services()` validate the\n  reported map and descriptor sizes. Previously, iterating the map, as\n  the stub does to build the e820 table and the unaccepted memory\n  bitmap, could read descriptors out of bounds or misaligned.\n- `boot::locate_device_path()`, used to find the initrd, no longer\n  turns a null pointer from the firmware into a handle.\n- `system::with_config_table()`, used to find the ACPI RSDP, no longer\n  builds a slice from a misaligned configuration table.\n\nNone of the breaking API changes affect the EFI stub. `uefi-macros` now\ndepends on `syn` 3, and `tdx-guest` still pulls in `uefi-raw` 0.14.0.",
          "timestamp": "2026-12-01T13:20:27Z",
          "url": "https://github.com/asterinas/asterinas/commit/141dcb21256cd237e7a91a4eb5a69b09d923c0d0"
        },
        "date": 1796259011106,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1762.879799",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10685.092304",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "33c879261f1bbddb35ff4bd601c62be059f4418d",
          "message": "Fix execve on directories to return EACCES\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-02T00:40:49Z",
          "url": "https://github.com/asterinas/asterinas/commit/33c879261f1bbddb35ff4bd601c62be059f4418d"
        },
        "date": 1796344699260,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1797.534889",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10684.358308",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "lrh2000@pku.edu.cn"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "f8b83bdfe19e0c835d4f542d710eda6fb0484b57",
          "message": "Enable LTP tests for `RLIMIT_NOFILE`\n\nCo-authored-by: Neo_Wang <78190481+whyprogrammer@users.noreply.github.com>",
          "timestamp": "2026-12-04T09:34:45Z",
          "url": "https://github.com/asterinas/asterinas/commit/f8b83bdfe19e0c835d4f542d710eda6fb0484b57"
        },
        "date": 1796432387137,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1644.62258",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10055.984452",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Wzhongkai",
            "username": "Wzhongkai",
            "email": "77773355+Wzhongkai@users.noreply.github.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "7cdfd3df84cc467bbfc76ff0d5b34b74085ced42",
          "message": "Fix `clone` argument order on RISC-V and AArch64\n\nDecode the last two raw clone arguments according to the target Linux ABI before constructing CloneArgs.\n\nEnable the existing AArch64 LTP clone10 test to verify that CLONE_SETTLS sets up separate thread-local storage.",
          "timestamp": "2026-12-05T08:06:35Z",
          "url": "https://github.com/asterinas/asterinas/commit/7cdfd3df84cc467bbfc76ff0d5b34b74085ced42"
        },
        "date": 1796520432399,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1865.691648",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10383.40952",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796604336329,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1785.78047",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10476.794764",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "committer": {
            "name": "Ruihan Li",
            "username": "lrh2000",
            "email": "3329907643@qq.com"
          },
          "id": "6b1ee8397bf00630b7db939e32c82ffcc4be9741",
          "message": "Require group execute permission for setgid on exec\n\nHonor the executable file group only when both `S_ISGID` and `S_IXGRP` are set. Check the effective GID and `AT_SECURE` for both group-execute modes in the exec regression test.",
          "timestamp": "2026-12-04T05:38:24Z",
          "url": "https://github.com/asterinas/asterinas/commit/6b1ee8397bf00630b7db939e32c82ffcc4be9741"
        },
        "date": 1796688085451,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1734.516102",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10295.938184",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "05670033cf20beea68812dcffc028ce80abbe73b",
          "message": "Fix `st_size` of `/proc/mounts` symlink to report target length\n\nIn Linux, `/proc/mounts` is created via `proc_symlink(\"mounts\", NULL,\n\"self/mounts\")`, which sets `inode->i_size` to `strlen(\"self/mounts\")`\n(11 bytes).\n\nOverride `ProcSymOps::inode_size()` in `MountsSymOps` to return\n`MOUNTS_LINK_TARGET.len()` and add a regression test in\n`test/initramfs/src/regression/fs/procfs/mounts.c`.",
          "timestamp": "2026-12-08T04:18:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/05670033cf20beea68812dcffc028ce80abbe73b"
        },
        "date": 1796775384414,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1778.618768",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10505.913429",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Neo_Wang",
            "username": "whyprogrammer",
            "email": "78190481+whyprogrammer@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "7e0f2a14ff52457620948830f3c556787a7e1063",
          "message": "Clamp socket buffer sizes so getsockopt never reports a negative size\n\n`SO_SNDBUFFORCE`/`SO_RCVBUFFORCE` (and the non-force variants) stored the\nuser-supplied size verbatim, so `getsockopt(SO_SNDBUF)` reported a value such\nas 0xffffff00 back as a negative integer — the CVE-2016-9793 pattern.\n\nClamp the value to `i32::MAX` before storing it. Linux clamps it in\n`sock_setsockopt()` (the `case SO_SNDBUF:` / `set_sndbuf:` block) before\ncomputing `sk_sndbuf`; note that Linux bounds it with `INT_MAX / 2` because\nit then doubles the value, whereas Asterinas stores the value as given, so\n`i32::MAX` is the bound that keeps `getsockopt` non-negative. The sockopt\ninterfaces themselves are being redesigned in #4285.\n\nThe LTP testcase `setsockopt04` (CVE-2016-9793) now passes.",
          "timestamp": "2026-12-03T07:55:43Z",
          "url": "https://github.com/asterinas/asterinas/commit/7e0f2a14ff52457620948830f3c556787a7e1063"
        },
        "date": 1796863960682,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1767.745143",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10700.852243",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "9712aa12f34f022364dee30293bbc41bef15b5fc",
          "message": "Use flake outputs for QEMU and vDSO in Docker images\n\n- Move Nix installation, flake configuration, and `flake.lock` channel\n  setup together into the OSDK Docker image so `osdk-dev` can build\n  `.#qemu` and provide a working Nix setup to downstream Docker images,\n  while keeping Asterinas-specific Nix utilities in\n  `prebuilt-nix-packages`.\n- Disabling GTK, SDL, SPICE, audio, and smart-card backends in\n  `qemu.nix` also removes them from `nix develop`, which shares this\n  package.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-11-27T02:32:59Z",
          "url": "https://github.com/asterinas/asterinas/commit/9712aa12f34f022364dee30293bbc41bef15b5fc"
        },
        "date": 1796961618698,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1854.555882",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10661.562494",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797031036310,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1799.086766",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10874.148666",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "zzj-5341",
            "username": "zzj-5341",
            "email": "242576472+zzj-5341@users.noreply.github.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "b995536e38d08dd850ff82ef6146aa8e63cbba47",
          "message": "Fix KEEP_CAPS clearing on execve when KEEP_CAPS_LOCKED is set\n\nSECBIT_KEEP_CAPS_LOCKED only locks explicit changes to SECBIT_KEEP_CAPS via prctl(); Linux still clears SECBIT_KEEP_CAPS unconditionally during execve() while preserving the lock bit.\n\nPreviously, Credentials_::apply_exec_cred cleared KEEP_CAPS via set_keep_capabilities(false)?, which failed with EPERM when both KEEP_CAPS and KEEP_CAPS_LOCKED were set. Because apply_exec_cred() runs after activate_vmar(), this failure also occurred past the point of no return in do_execve_no_return().\n\nAdd AtomicSecureBits::clear_keep_caps_on_exec() to clear only the KEEP_CAPS bit without failing on KEEP_CAPS_LOCKED, simplify apply_exec_cred() to be infallible, and add a regression test covering execve() with locked KEEP_CAPS.",
          "timestamp": "2026-12-10T02:47:28Z",
          "url": "https://github.com/asterinas/asterinas/commit/b995536e38d08dd850ff82ef6146aa8e63cbba47"
        },
        "date": 1797117609145,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1773.837309",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10593.049223",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797204572425,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1769.705961",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10848.647553",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "44ea402b8c98b9845f7ff6250aed00d5ab7a3565",
          "message": "Bump LTP to `cad6177fa455` and update the syscall test list\n\nLTP `20260930` predates the fix that makes `epoll_wait04` honor\n`LTP_TIMEOUT_MUL`. Pin a later commit so we can use the fix without\ncarrying a local patch.\n\nEnable `mremap08` to keep testing the successful moves that LTP split\nout of `mremap05`.\n\nOn AArch64, `fallocate01` now cleans up without warnings. Exclude\n`epoll_create03` there because it reports `ENOTDIR` after the test\nsummary, so Kirk misses the warning.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-12T07:09:37Z",
          "url": "https://github.com/asterinas/asterinas/commit/44ea402b8c98b9845f7ff6250aed00d5ab7a3565"
        },
        "date": 1797291143445,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1815.22419",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10780.176225",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "driftwright",
            "username": "driftwright",
            "email": "361138815+driftwright@users.noreply.github.com"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a",
          "message": "Address review of SO_PROTOCOL support\n\nDefine SO_PROTOCOL in socket_options of the coverage file, make\nsocket_protocol() return Option<i32> (None for UNIX sockets), and\nshorten the two doc comments.\n\nSigned-off-by: driftwright <361138815+driftwright@users.noreply.github.com>",
          "timestamp": "2026-12-11T16:44:29Z",
          "url": "https://github.com/asterinas/asterinas/commit/5b86e0fe3d03c020c0d80cb2f06a4184078aaf6a"
        },
        "date": 1797378952249,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1771.215895",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10276.623608",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1",
          "message": "Save x86-64 user registers in place and enter user mode with jumps\n\nMake two changes to how x86-64 enters and leaves user mode.\n\nFirst, store the user-mode registers of `UserContext` in a `TrapFrame`,\nreplacing `RawUserContext`, and point `TSS.sp0` to its end while the\nCPU is in user mode. A trap from user mode then pushes the user-mode\nregisters directly into the `TrapFrame`, instead of onto the kernel\nstack, from where `trap.S` copied them. To share its layout with\n`UserContext`, `TrapFrame` groups its general-purpose registers into a\n`GeneralRegs` field and becomes 16-byte aligned, and `rsp` and `rip`\nmove out of `GeneralRegs` to their places in the trap frame.\n\nSecond, replace `RawUserContext::run` with `run_user_mode`, an\nalways-inlined function whose `asm!` block jumps to `enter_user_mode`\nwith a resume address, and make `leave_user_mode` jump back to that\naddress after the next trap. Previously, `run` called `syscall_return`,\nwhich returned only after user code had run. So the kernel left a\n`call` pending while user code ran, and after the next trap, it\nexecuted a `ret` before any `call`. Since user code and the kernel\nshare the return stack buffer, the next `ret` in user space popped the\nkernel's return address, and the kernel's `ret` popped one pushed by\nuser code, so both were mispredicted on every system call. Now\n`run_user_mode` is inlined into the loop of `UserMode::loop_with_until`\nand crosses the user-kernel boundary only with jumps, so no `call` is\npending in user mode and no `ret` precedes a `call` after a trap.\n\n`run_user_mode` is an `unsafe fn` because it relies on the `cs`, `ss`,\nand `rflags` invariants that `UserContext` maintains.\n\nWith these changes, `syscall.rs` and `syscall.S` are rewritten and no\nlonger contain code from trapframe-rs, so replace their trapframe-rs\nlicense notices with the plain MPL-2.0 header.\n\nIn LMbench under KVM, this series reduces the latency of `getppid` from\n69.4 ns to 53.2 ns and that of `read` from 102.2 ns to 84.5 ns.\n\nThe design is inspired by #4466 by Zhenchen Wang, which also saves the\ntrap frame in place but moves the user-mode loop into assembly.\n\nCo-authored-by: Zhenchen Wang <wangzhenchen2026@iscas.ac.cn>",
          "timestamp": "2026-12-12T08:53:16Z",
          "url": "https://github.com/asterinas/asterinas/commit/529e2f8c57e1f6eb05fbb885c168b6a59ee65bc1"
        },
        "date": 1797464667057,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1805.441073",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10697.570233",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "MoFish",
            "username": "MovFish",
            "email": "mofish@mofish.cafe"
          },
          "committer": {
            "name": "Jianfeng Jiang",
            "username": "StevenJiang1110",
            "email": "jiangjianfeng.jjf@antgroup.com"
          },
          "id": "547b6b6a5a837aab7f81f9cc6c2481056a13d60c",
          "message": "Add regression test for userspace uevent delivery",
          "timestamp": "2026-11-27T15:52:09Z",
          "url": "https://github.com/asterinas/asterinas/commit/547b6b6a5a837aab7f81f9cc6c2481056a13d60c"
        },
        "date": 1797551137279,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1820.781587",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10906.339627",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797637120075,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1772.495145",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10857.759587",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797722434152,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1677.872593",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10625.376498",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "王天祥",
            "username": "Fracwtx",
            "email": "241220095@smail.nju.edu.cn"
          },
          "committer": {
            "name": "Chengjun Chen",
            "username": "cchanging",
            "email": "344789491@qq.com"
          },
          "id": "5fecf539bc4a31c748806040c4e38908524055e3",
          "message": "Reject anonymous dentries when preparing mount attachments\n\nReject anonymous dentries as both mount sources and targets before modifying the mount tree. This also prevents mount propagation from encountering anonymous mountpoints.\n\nUse dentry pointer identity for mount namespace loop detection.\n\nAdd a regression test covering both bind mount directions.",
          "timestamp": "2026-12-05T05:34:14Z",
          "url": "https://github.com/asterinas/asterinas/commit/5fecf539bc4a31c748806040c4e38908524055e3"
        },
        "date": 1797809110402,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1895.785478",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10269.713561",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lei Li",
            "username": "hburaylee",
            "email": "lilei@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "532d5acf8ca84c829f5ce7654c9322d3dd5e8381",
          "message": "Remove unused proc-macro2 dependency from nixos-test-macro\n\nSigned-off-by: Lei Li <lilei@tlaic.ac.cn>",
          "timestamp": "2026-12-21T06:37:13Z",
          "url": "https://github.com/asterinas/asterinas/commit/532d5acf8ca84c829f5ce7654c9322d3dd5e8381"
        },
        "date": 1797895830926,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1732.607713",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10322.708062",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chen Chengjun",
            "username": "cchanging",
            "email": "chenchengjun.ccj@antgroup.com"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "f25d7e84d85d28dcf97960d403882a56f1c635f9",
          "message": "Add regression test for file-cache reclaim under memory pressure on ext2",
          "timestamp": "2026-12-04T07:32:06Z",
          "url": "https://github.com/asterinas/asterinas/commit/f25d7e84d85d28dcf97960d403882a56f1c635f9"
        },
        "date": 1797986455210,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1659.575125",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10465.763855",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798072941057,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1722.625369",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10538.125361",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Ruowen Qin",
            "username": "chinrw",
            "email": "qinruowen@tlaic.ac.cn"
          },
          "committer": {
            "name": "Tate, Hongliang Tian",
            "username": "tatetian",
            "email": "tatetian@gmail.com"
          },
          "id": "2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17",
          "message": "Mount `/root/.cache/nix` as a BuildKit cache in Docker builds\n\n- Keep Nix fetcher, evaluation, and binary-cache metadata out of\n  `osdk-dev`, `prebuilt-nix-packages`, and `kernel-dev` Docker image\n  layers while sharing `/root/.cache/nix` across `RUN` steps and builds\n  on the same BuildKit builder.\n\nSigned-off-by: Ruowen Qin <qinruowen@tlaic.ac.cn>",
          "timestamp": "2026-12-07T09:00:15Z",
          "url": "https://github.com/asterinas/asterinas/commit/2a18de486f6d30b05f9d6a6cd2d284f21d7ebc17"
        },
        "date": 1798159694959,
        "tool": "customBiggerIsBetter",
        "title": "[NVMe] The bandwidth of sequential reads (direct I/O, w/o IOMMU)",
        "description": "fio -filename=/dev/nvme0n1 -size=1G -bs=1M -direct=1",
        "display": true,
        "benches": [
          {
            "name": "Average direct I/O read bandwidth on Linux",
            "value": "1830.092849",
            "unit": "MB/s",
            "extra": "linux_result"
          },
          {
            "name": "Average direct I/O read bandwidth on Asterinas",
            "value": "10367.209182",
            "unit": "MB/s",
            "extra": "aster_result"
          }
        ]
      }
    ]
  }
}